/**
 * Lecture paginée de l'historique (`GET /api/v1/history/*`), seule utilisée pendant la période
 * d'import : l'overlay enchaîne les pages (curseur `before`) pour récupérer tout l'historique.
 */

export type ParseResult<T> = { ok: true; value: T } | { ok: false; error: string };

/**
 * Ancienne taille maximale d'un lot d'écriture, toujours renvoyée par les GET (`maxBatch`) pour
 * ne pas changer leur contrat avec les versions de l'overlay déjà installées.
 */
export const MAX_HISTORY_BATCH = 100;

/** Bornes de la lecture paginée. */
export const DEFAULT_PAGE_SIZE = 50;
export const MAX_PAGE_SIZE = 200;

/**
 * Bornes du curseur `before` : Wakfu est sorti en 2012, et une date au-delà de maintenant + 1 jour
 * ne vient pas d'un historique réel. Ces bornes tiennent aussi toute date loin des limites de
 * `timestamptz`.
 */
const HISTORY_MIN_DATE_MS = Date.UTC(2012, 0, 1);
const HISTORY_MAX_FUTURE_SKEW_MS = 24 * 60 * 60 * 1000;

/** Longueur maximale d'une valeur reprise dans un message d'erreur renvoyé au client. */
const MAX_ECHOED_VALUE_LENGTH = 64;

/** Séparateur date/id du curseur de page (absent d'une date ISO 8601). */
const PAGE_CURSOR_SEPARATOR = '~';

export interface PageQuery {
  limit: number;
  /**
   * Curseur d'ancienneté : ne renvoyer que les entrées strictement antérieures à cette date.
   * Pagination par valeur (pas `OFFSET`).
   */
  before: Date | null;
  /**
   * Départage des entrées de même horodatage que `before` (curseur composite `(date, id)`) : sans
   * lui, les lignes partageant l'horodatage de la dernière ligne d'une page seraient sautées.
   * `null` pour un curseur à l'ancien format (date seule), toujours accepté.
   */
  beforeId: number | null;
}

function echoValue(raw: unknown): string {
  const text = String(raw);
  return text.length > MAX_ECHOED_VALUE_LENGTH
    ? `${text.slice(0, MAX_ECHOED_VALUE_LENGTH)}…`
    : text;
}

function parseBoundedDate(raw: string, now: Date): ParseResult<Date> {
  if (raw.length > 64) return { ok: false, error: 'before invalide' };
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) {
    return { ok: false, error: `before invalide : ${echoValue(raw)}` };
  }
  if (parsed.getTime() < HISTORY_MIN_DATE_MS) {
    return { ok: false, error: `before antérieur à 2012 : ${echoValue(raw)}` };
  }
  if (parsed.getTime() > now.getTime() + HISTORY_MAX_FUTURE_SKEW_MS) {
    return { ok: false, error: `before dans le futur : ${echoValue(raw)}` };
  }
  return { ok: true, value: parsed };
}

export function parsePageQuery(
  params: URLSearchParams,
  now: Date = new Date(),
): ParseResult<PageQuery> {
  const rawLimit = params.get('limit');
  let limit = DEFAULT_PAGE_SIZE;
  if (rawLimit !== null) {
    const parsed = Number(rawLimit);
    if (!Number.isInteger(parsed) || parsed <= 0 || parsed > MAX_PAGE_SIZE) {
      return { ok: false, error: `limit invalide (1..${MAX_PAGE_SIZE})` };
    }
    limit = parsed;
  }

  const rawBefore = params.get('before');
  if (rawBefore === null) return { ok: true, value: { limit, before: null, beforeId: null } };
  const separator = rawBefore.lastIndexOf(PAGE_CURSOR_SEPARATOR);
  const rawDate = separator === -1 ? rawBefore : rawBefore.slice(0, separator);
  const before = parseBoundedDate(rawDate, now);
  if (!before.ok) return before;
  if (separator === -1) return { ok: true, value: { limit, before: before.value, beforeId: null } };
  const beforeId = Number(rawBefore.slice(separator + 1));
  if (!Number.isSafeInteger(beforeId) || beforeId <= 0) {
    return { ok: false, error: `before invalide : ${echoValue(rawBefore)}` };
  }
  return { ok: true, value: { limit, before: before.value, beforeId } };
}

/** Curseur `nextBefore` de la dernière ligne d'une page pleine : opaque pour les clients. */
export function encodePageCursor(at: Date, id: number): string {
  return `${at.toISOString()}${PAGE_CURSOR_SEPARATOR}${id}`;
}
