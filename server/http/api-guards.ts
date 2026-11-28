/**
 * Garde-fous communs aux routes de l'API de compte encore ouvertes pendant la période d'import
 * (`POST /history/imported`) : limitation de débit PAR COMPTE et réponse 500 générique.
 *
 * Réutilise le mécanisme des routes `/auth/*` (`server/auth/rate-limit.ts`, table
 * `auth_rate_limits`, une seule requête SQL par appel).
 *
 * **Fenêtre de 10 minutes, obligatoirement** (`MAX_RATE_LIMIT_WINDOW_MS`) : la purge
 * opportuniste de `checkRateLimit` efface TOUTES les lignes `auth_rate_limits` plus anciennes
 * qu'une fenêtre de la règle appelante, tous compartiments confondus — une règle à fenêtre plus
 * courte remettrait à zéro les compteurs des routes d'authentification, une règle plus longue
 * verrait ses propres lignes purgées par elles, et la durée de conservation annoncée par la
 * politique de confidentialité (10 minutes) ne serait plus exacte. Les compartiments portent
 * l'identifiant du compte, comme ceux des routes de session (`auth:session:user:<id>`).
 */

import { MAX_RATE_LIMIT_WINDOW_MS, checkRateLimit, type RateLimitRule } from '../auth/rate-limit';
import type { AuthStore } from '../auth/store';

/**
 * Confirmation de fin d'import par l'overlay (`POST /history/imported`) : un appel par import
 * complet, la limite ne sert qu'à borner un client qui bouclerait.
 */
export const HISTORY_IMPORTED_RULE: RateLimitRule = {
  limit: 30,
  windowMs: MAX_RATE_LIMIT_WINDOW_MS,
};

export type UserLimitedAction = 'history:imported';

const RULE_BY_ACTION: Record<UserLimitedAction, RateLimitRule> = {
  'history:imported': HISTORY_IMPORTED_RULE,
};

/** Compartiment de comptage d'une action pour un compte — ex. `history:imported:user:<uuid>`. */
export function userRateLimitBucket(action: UserLimitedAction, userId: string): string {
  return `${action}:user:${userId}`;
}

function jsonResponse(body: unknown, status: number, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...extraHeaders },
  });
}

/**
 * `null` si le compte peut poursuivre, sinon la réponse 429 (avec `Retry-After`) à renvoyer telle
 * quelle. Une panne de la table de comptage ne bloque jamais l'utilisateur (on laisse passer en
 * le journalisant) : le garde-fou est un frein à l'abus, pas une dépendance de disponibilité.
 */
export async function enforceUserRateLimit(
  store: AuthStore,
  action: UserLimitedAction,
  userId: string,
  now: Date = new Date(),
  /** Poids de l'appel : 1 par défaut. */
  amount = 1,
): Promise<Response | null> {
  let result: Awaited<ReturnType<typeof checkRateLimit>>;
  try {
    result = await checkRateLimit(
      store,
      userRateLimitBucket(action, userId),
      RULE_BY_ACTION[action],
      now,
      amount,
    );
  } catch (error) {
    console.error(`[rate-limit] ${action} : comptage indisponible`, error);
    return null;
  }
  if (result.allowed) return null;
  return jsonResponse({ error: 'trop de requêtes', code: 'rate_limited' }, 429, {
    'retry-after': String(result.retryAfterSeconds),
  });
}

/**
 * Réponse 500 générique : l'erreur (message Postgres, pile, nom de contrainte...) est journalisée
 * côté serveur (`console.error`, visible dans les journaux Cloudflare), JAMAIS renvoyée au client.
 */
export function internalErrorResponse(label: string, error: unknown): Response {
  console.error(`[${label}]`, error);
  return jsonResponse({ error: 'erreur interne' }, 500);
}
