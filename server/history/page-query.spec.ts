import { describe, expect, it } from 'vitest';
import { MAX_PAGE_SIZE, encodePageCursor, parsePageQuery } from './page-query';

describe('parsePageQuery', () => {
  it('applique les valeurs par défaut', () => {
    expect(parsePageQuery(new URLSearchParams())).toEqual({
      ok: true,
      value: { limit: 50, before: null, beforeId: null },
    });
  });

  it('lit un curseur before valide', () => {
    const parsed = parsePageQuery(new URLSearchParams('limit=10&before=2026-08-11T10:00:00.000Z'));
    expect(parsed.ok && parsed.value.limit).toBe(10);
    expect(parsed.ok && parsed.value.before?.toISOString()).toBe('2026-08-11T10:00:00.000Z');
  });

  it('lit un curseur composite (date, id) et reste compatible avec l’ancien format', () => {
    const cursor = encodePageCursor(new Date('2026-08-11T10:00:00.000Z'), 42);
    const parsed = parsePageQuery(new URLSearchParams({ before: cursor }));
    expect(parsed.ok && parsed.value.before?.toISOString()).toBe('2026-08-11T10:00:00.000Z');
    expect(parsed.ok && parsed.value.beforeId).toBe(42);
    const legacy = parsePageQuery(new URLSearchParams('before=2026-08-11T10:00:00.000Z'));
    expect(legacy.ok && legacy.value.beforeId).toBeNull();
    expect(parsePageQuery(new URLSearchParams({ before: '2026-08-11T10:00:00.000Z~x' })).ok).toBe(
      false,
    );
  });

  it('refuse une limite hors bornes', () => {
    expect(parsePageQuery(new URLSearchParams(`limit=${MAX_PAGE_SIZE + 1}`)).ok).toBe(false);
    expect(parsePageQuery(new URLSearchParams('limit=0')).ok).toBe(false);
    expect(parsePageQuery(new URLSearchParams('limit=abc')).ok).toBe(false);
  });

  it('refuse un curseur illisible', () => {
    expect(parsePageQuery(new URLSearchParams('before=avant-hier')).ok).toBe(false);
  });
});
