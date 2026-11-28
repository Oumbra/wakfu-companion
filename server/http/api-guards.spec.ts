import { describe, expect, it, vi } from 'vitest';
import { createMemoryAuthStore } from '../auth/memory-store';
import { MAX_RATE_LIMIT_WINDOW_MS } from '../auth/rate-limit';
import type { AuthStore } from '../auth/store';
import {
  HISTORY_IMPORTED_RULE,
  enforceUserRateLimit,
  internalErrorResponse,
  userRateLimitBucket,
} from './api-guards';

const USER = '00000000-0000-4000-8000-000000000001';
const OTHER = '00000000-0000-4000-8000-000000000002';
const NOW = new Date('2026-09-23T12:03:00.000Z');

describe('limitation de débit par compte', () => {
  it('utilise la fenêtre commune de 10 min (purge partagée)', () => {
    expect(HISTORY_IMPORTED_RULE.windowMs).toBe(MAX_RATE_LIMIT_WINDOW_MS);
  });

  it('compartimente par action et par compte', () => {
    expect(userRateLimitBucket('history:imported', USER)).toBe(`history:imported:user:${USER}`);
    expect(userRateLimitBucket('history:imported', OTHER)).not.toBe(
      userRateLimitBucket('history:imported', USER),
    );
  });

  it('laisse passer jusqu’au seuil, puis répond 429 avec Retry-After', async () => {
    const store = createMemoryAuthStore();
    for (let i = 0; i < HISTORY_IMPORTED_RULE.limit; i++) {
      expect(await enforceUserRateLimit(store, 'history:imported', USER, NOW)).toBeNull();
    }
    const blocked = await enforceUserRateLimit(store, 'history:imported', USER, NOW);
    expect(blocked?.status).toBe(429);
    expect(blocked?.headers.get('retry-after')).toBe('420');
    expect(blocked?.headers.get('cache-control')).toBe('no-store');
    expect(await blocked?.json()).toEqual({ error: 'trop de requêtes', code: 'rate_limited' });

    // Un autre compte n'est pas affecté.
    expect(await enforceUserRateLimit(store, 'history:imported', OTHER, NOW)).toBeNull();
    // Fenêtre suivante : de nouveau autorisé.
    const later = new Date(NOW.getTime() + MAX_RATE_LIMIT_WINDOW_MS);
    expect(await enforceUserRateLimit(store, 'history:imported', USER, later)).toBeNull();
  });

  it('laisse passer (en journalisant) si le comptage est indisponible', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const broken = {
      bumpRateLimit: () => Promise.reject(new Error('base injoignable')),
      purgeRateLimits: () => Promise.resolve(),
    } as unknown as AuthStore;
    expect(await enforceUserRateLimit(broken, 'history:imported', USER, NOW)).toBeNull();
    expect(error).toHaveBeenCalled();
    error.mockRestore();
  });
});

describe('internalErrorResponse', () => {
  it('ne renvoie jamais le détail de l’erreur au client', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const response = internalErrorResponse(
      'test',
      new Error('duplicate key value violates unique constraint "fights_pkey" host=ep-secret'),
    );
    expect(response.status).toBe(500);
    const text = await response.text();
    expect(text).toBe('{"error":"erreur interne"}');
    expect(error).toHaveBeenCalledWith('[test]', expect.any(Error));
    error.mockRestore();
  });
});
