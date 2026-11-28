/**
 * Implémentation mémoire du port `AuthStore` — utilisée par les tests
 * (server/auth/flow.spec.ts) pour valider la logique d'authentification sans
 * base Postgres ni réseau, comme le demande le prompt 5.1.
 *
 * Elle n'est jamais chargée par les Pages Functions (aucune route ne
 * l'importe) : le déploiement embarque uniquement `db-store.ts`.
 *
 * Elle reproduit fidèlement les deux garanties d'atomicité de
 * l'implémentation SQL — usage unique de l'autorisation
 * (`consumeAuthorization`) et incrément du compteur de débit — pour que les
 * tests portent sur le même comportement que la production.
 */

import type {
  AuthStore,
  AuthorizationRecord,
  IdentityRecord,
  PairingRecord,
  ProviderId,
  SessionRecord,
  UserRecord,
} from './store';
import { sha256Hex } from './crypto';
import { NATIVE_SESSION_USER_AGENT } from './pairing';

interface StoredAuthorization extends AuthorizationRecord {
  consumedAt: Date | null;
}

interface StoredPairing extends PairingRecord {
  sessionToken: string | null;
  claimedUserId: string | null;
  claimedAt: Date | null;
  consumedAt: Date | null;
}

export interface MemoryAuthStore extends AuthStore {
  /** Accès direct pour les assertions de test. */
  readonly users: Map<string, UserRecord>;
  /** Dernière activité par compte (`users.last_seen_at`), par `userId`. */
  readonly lastSeenAt: Map<string, Date>;
  /** Comptes dont `users.history_imported` vaut true. */
  readonly historyImported: Set<string>;
  readonly identities: Map<string, IdentityRecord>;
  readonly sessions: Map<string, SessionRecord>;
}

export function createMemoryAuthStore(): MemoryAuthStore {
  const authorizations = new Map<string, StoredAuthorization>();
  const users = new Map<string, UserRecord>();
  const lastSeenAt = new Map<string, Date>();
  const historyImported = new Set<string>();
  const identities = new Map<string, IdentityRecord>();
  const sessions = new Map<string, SessionRecord>();
  const rateLimits = new Map<string, number>();
  const pairings = new Map<string, StoredPairing>(); // clé : deviceCode
  let nextUserId = 1;

  const identityKey = (provider: ProviderId, providerUid: string) => `${provider}:${providerUid}`;
  const rateKey = (bucket: string, windowStart: Date) => `${bucket}@${windowStart.toISOString()}`;
  // Cascade « ON DELETE » de la base, reproduite ici : identités et sessions
  // partent avec le compte (suppression demandée comme purge d'inactivité).
  const deleteUser = (userId: string) => {
    users.delete(userId);
    lastSeenAt.delete(userId);
    historyImported.delete(userId);
    for (const [key, identity] of identities) {
      if (identity.userId === userId) identities.delete(key);
    }
    for (const [key, session] of sessions) {
      if (session.userId === userId) sessions.delete(key);
    }
    // Miroir du `ON DELETE CASCADE` de `native_pairings.claimed_user_id`.
    for (const [key, pairing] of pairings) {
      if (pairing.claimedUserId === userId) pairings.delete(key);
    }
  };

  return {
    users,
    lastSeenAt,
    historyImported,
    identities,
    sessions,

    async createAuthorization(record) {
      authorizations.set(record.state, { ...record, consumedAt: null });
    },

    async consumeAuthorization(state, now) {
      const row = authorizations.get(state);
      if (!row) return null;
      if (row.consumedAt !== null) return null; // rejeu
      if (row.expiresAt.getTime() <= now.getTime()) return null;
      row.consumedAt = now;
      return {
        state: row.state,
        provider: row.provider,
        codeVerifier: row.codeVerifier,
        redirectTo: row.redirectTo,
        expiresAt: row.expiresAt,
      };
    },

    async purgeExpiredAuthorizations(now) {
      for (const [state, row] of authorizations) {
        if (row.expiresAt.getTime() < now.getTime()) authorizations.delete(state);
      }
    },

    async findIdentity(provider, providerUid) {
      return identities.get(identityKey(provider, providerUid)) ?? null;
    },

    async listIdentities(userId) {
      return [...identities.values()].filter((identity) => identity.userId === userId);
    },

    async findUserByEmail(email) {
      return [...users.values()].find((user) => user.email === email) ?? null;
    },

    async findUserById(userId) {
      return users.get(userId) ?? null;
    },

    async createUser(input) {
      const user: UserRecord = {
        id: `user-${nextUserId++}`,
        email: input.email,
        displayName: input.displayName,
      };
      users.set(user.id, user);
      lastSeenAt.set(user.id, new Date()); // DEFAULT now() de la colonne
      return user;
    },

    async linkIdentity(input) {
      const key = identityKey(input.provider, input.providerUid);
      const existing = identities.get(key);
      if (existing) return existing.userId;
      identities.set(key, {
        provider: input.provider,
        providerUid: input.providerUid,
        userId: input.userId,
        email: input.email,
        linkedAt: input.now,
      });
      return input.userId;
    },

    async updateIdentityEmail(provider, providerUid, email) {
      const identity = identities.get(identityKey(provider, providerUid));
      if (identity) identity.email = email;
    },

    async updateUser(userId, patch) {
      const user = users.get(userId);
      if (!user) return;
      if (patch.email !== undefined) user.email = patch.email;
      if (patch.displayName !== undefined) user.displayName = patch.displayName;
      if (patch.lastSeenAt !== undefined) lastSeenAt.set(userId, patch.lastSeenAt);
    },

    async markHistoryImported(userId) {
      if (users.has(userId)) historyImported.add(userId);
    },

    async purgeInactiveUsers(before) {
      let purged = 0;
      for (const [userId, seenAt] of lastSeenAt) {
        if (seenAt.getTime() >= before.getTime()) continue;
        deleteUser(userId);
        purged++;
      }
      return purged;
    },

    async deleteUser(userId) {
      deleteUser(userId);
    },

    async createSession(record) {
      sessions.set(record.idHash, { ...record });
    },

    async findSession(idHash) {
      const session = sessions.get(idHash);
      return session ? { ...session } : null;
    },

    async touchSession(idHash, patch) {
      const session = sessions.get(idHash);
      if (!session) return;
      session.lastUsedAt = patch.lastUsedAt;
      session.expiresAt = patch.expiresAt;
    },

    async revokeSession(idHash, now) {
      const session = sessions.get(idHash);
      if (!session || session.revokedAt !== null) return false;
      session.revokedAt = now;
      return true;
    },

    async deleteSession(idHash) {
      return sessions.delete(idHash);
    },

    async supersedeSession(idHash, patch) {
      const session = sessions.get(idHash);
      if (!session) return false;
      if (patch.onlyIfCurrent && session.supersededAt !== null) return false;
      session.supersededAt = patch.supersededAt;
      session.expiresAt = patch.expiresAt;
      return true;
    },

    async revokeSessionChain(chainId, now, exceptIdHash) {
      let revoked = 0;
      for (const session of sessions.values()) {
        const inChain = session.chainId === chainId || session.idHash === chainId;
        if (!inChain || session.revokedAt !== null) continue;
        if (exceptIdHash && session.idHash === exceptIdHash) continue;
        session.revokedAt = now;
        revoked++;
      }
      return revoked;
    },

    async markGraceRotation(idHash, now) {
      const session = sessions.get(idHash);
      if (!session || session.graceRotatedAt !== null) return false;
      session.graceRotatedAt = now;
      return true;
    },

    async revokeAllSessions(userId, now, exceptIdHash) {
      let revoked = 0;
      for (const session of sessions.values()) {
        if (session.userId !== userId || session.revokedAt !== null) continue;
        if (exceptIdHash && session.idHash === exceptIdHash) continue;
        session.revokedAt = now;
        revoked++;
      }
      return revoked;
    },

    async listSessions(userId, now) {
      return [...sessions.values()]
        .filter(
          (session) =>
            session.userId === userId &&
            session.revokedAt === null &&
            session.supersededAt === null &&
            session.expiresAt.getTime() > now.getTime(),
        )
        .map((session) => ({ ...session }));
    },

    async purgeDeadSessions(before) {
      let purged = 0;
      for (const [key, session] of sessions) {
        const expiredBefore = session.expiresAt.getTime() < before.getTime();
        const revokedBefore =
          session.revokedAt !== null && session.revokedAt.getTime() < before.getTime();
        if (!expiredBefore && !revokedBefore) continue;
        sessions.delete(key);
        purged++;
      }
      return purged;
    },

    async bumpRateLimit(bucket, windowStart, amount = 1) {
      const key = rateKey(bucket, windowStart);
      const next = (rateLimits.get(key) ?? 0) + amount;
      rateLimits.set(key, next);
      return next;
    },

    async purgeRateLimits(before) {
      for (const key of rateLimits.keys()) {
        const windowStart = new Date(key.slice(key.lastIndexOf('@') + 1));
        if (windowStart.getTime() < before.getTime()) rateLimits.delete(key);
      }
    },

    async createPairing(record) {
      pairings.set(record.deviceCode, {
        ...record,
        sessionToken: null,
        claimedUserId: null,
        claimedAt: null,
        consumedAt: null,
      });
    },

    async claimPairing(userCode, userId, now) {
      const row = [...pairings.values()].find((p) => p.userCode === userCode);
      if (!row) return false;
      if (row.claimedAt !== null) return false; // déjà réclamé
      if (row.expiresAt.getTime() <= now.getTime()) return false;
      row.claimedUserId = userId;
      row.claimedAt = now;
      return true;
    },

    async pollPairing(deviceCode, now) {
      const row = pairings.get(deviceCode);
      if (!row || row.expiresAt.getTime() <= now.getTime()) return { status: 'expired' };
      // Vérifié AVANT le statut pending/claimed : une fois consommé, `sessionToken` est effacé,
      // donc indiscernable d'un appairage encore pending si on ne teste pas `consumedAt` en 1er.
      if (row.consumedAt !== null) return { status: 'expired' }; // déjà consommé par un poll précédent
      if (!row.claimedAt || (!row.claimedUserId && !row.sessionToken)) return { status: 'pending' };
      row.consumedAt = now;
      const legacyToken = row.sessionToken;
      row.sessionToken = null;
      return { status: 'claimed', userId: row.claimedUserId, legacyToken };
    },

    async purgeExpiredPairings(now) {
      for (const [deviceCode, row] of pairings) {
        if (row.expiresAt.getTime() >= now.getTime()) continue;
        // Jeton jamais remis à l'overlay : sa session part avec l'appairage (voir le port).
        if (row.consumedAt === null && row.sessionToken) {
          const idHash = await sha256Hex(row.sessionToken);
          if (sessions.get(idHash)?.userAgent === NATIVE_SESSION_USER_AGENT) {
            sessions.delete(idHash);
          }
        }
        pairings.delete(deviceCode);
      }
    },

    async findPendingPairing(userCode, now) {
      const row = [...pairings.values()].find((p) => p.userCode === userCode);
      if (!row || row.claimedAt !== null || row.expiresAt.getTime() <= now.getTime()) return null;
      return {
        deviceCode: row.deviceCode,
        userCode: row.userCode,
        expiresAt: row.expiresAt,
        createdAt: row.createdAt,
        requesterCountry: row.requesterCountry,
        requesterUserAgent: row.requesterUserAgent,
      };
    },
  };
}
