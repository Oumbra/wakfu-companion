import { beforeEach, describe, expect, it, vi } from 'vitest';
import { deriveCsrfToken, openSession } from '../auth/flow';
import { createMemoryAuthStore, type MemoryAuthStore } from '../auth/memory-store';
import { SESSION_COOKIE } from '../auth/cookies';

/**
 * `POST /api/v1/history/imported` (functions/api/v1/history/imported.ts) exercé de bout en bout :
 * la vraie route, la vraie résolution de session (`authenticate`) et le vrai contrôle CSRF, sur le
 * store mémoire à la place de Neon — seuls `createDb`/`createDbAuthStore` sont remplacés.
 */
const holder = vi.hoisted(() => ({ store: null as unknown }));
vi.mock('../db/client', () => ({ createDb: () => ({}) }));
vi.mock('../auth/db-store', () => ({ createDbAuthStore: () => holder.store }));

const { onRequestPost } = await import('../../functions/api/v1/history/imported');

const ENV = { DATABASE_URL: 'postgres://test' };

function call(headers: Record<string, string>): Promise<Response> {
  const request = new Request('https://wakfu-companion.test/api/v1/history/imported', {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: '{}',
  });
  return onRequestPost({ request, env: ENV } as never) as unknown as Promise<Response>;
}

describe('POST /api/v1/history/imported', () => {
  let store: MemoryAuthStore;
  let userId: string;
  let token: string;

  beforeEach(async () => {
    store = createMemoryAuthStore();
    holder.store = store;
    userId = (await store.createUser({ email: 'joueur@example.test', displayName: 'Joueur' })).id;
    token = (await openSession(store, userId, { now: new Date(), userAgent: 'native-overlay' }))
      .token;
  });

  it('401 sans session, drapeau inchangé', async () => {
    const response = await call({});
    expect(response.status).toBe(401);
    expect(store.historyImported.has(userId)).toBe(false);
  });

  it('401 avec un jeton inconnu', async () => {
    const response = await call({ authorization: 'Bearer ' + 'a'.repeat(43) });
    expect(response.status).toBe(401);
    expect(store.historyImported.has(userId)).toBe(false);
  });

  it('porteur natif : 200 {"ok":true} sans jeton CSRF, drapeau passé à true', async () => {
    const response = await call({ authorization: `Bearer ${token}` });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(store.historyImported.has(userId)).toBe(true);
  });

  it('idempotent : un second appel répond 200 et laisse le drapeau à true', async () => {
    await call({ authorization: `Bearer ${token}` });
    const again = await call({ authorization: `Bearer ${token}` });
    expect(again.status).toBe(200);
    expect(await again.json()).toEqual({ ok: true });
    expect([...store.historyImported]).toEqual([userId]);
  });

  it('session de navigateur : 403 sans X-CSRF-Token, 200 avec', async () => {
    const cookie = `${SESSION_COOKIE}=${token}`;
    const refused = await call({ cookie });
    expect(refused.status).toBe(403);
    expect(store.historyImported.has(userId)).toBe(false);

    const accepted = await call({ cookie, 'x-csrf-token': await deriveCsrfToken(token) });
    expect(accepted.status).toBe(200);
    expect(store.historyImported.has(userId)).toBe(true);
  });

  it('le drapeau part avec le compte', async () => {
    await call({ authorization: `Bearer ${token}` });
    await store.deleteUser(userId);
    expect(store.historyImported.has(userId)).toBe(false);
  });
});
