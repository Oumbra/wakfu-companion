import { Injectable } from '@angular/core';

export type ApiErrorKind = 'offline' | 'timeout' | 'http' | 'network';

export interface ApiError {
  kind: ApiErrorKind;
  /** Renseigné uniquement pour `kind: 'http'`. */
  status?: number;
  /** Délai demandé par l'en-tête `Retry-After` (429/503 surtout), en ms — absent si non fourni
   * ou illisible. Voir `parseRetryAfterMs`. */
  retryAfterMs?: number;
  /** Code d'erreur applicatif du corps JSON (`{ code: '...' }`), lu seulement pour un 403 — ex.
   * `browser_session_required` (route réservée à une session de navigateur). */
  code?: string;
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiError };

const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_RETRIES = 2;
const RETRY_DELAY_MS = 500;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Client HTTP de l'API (`/api/v1/*`), servie depuis la même origine que le site (pas de CORS, pas
 * de base d'URL par environnement). `credentials: 'include'` : la page d'appairage s'appuie sur le
 * cookie de session posé par la connexion Discord/Google.
 */
@Injectable({ providedIn: 'root' })
export class ApiClientService {
  private readonly baseUrl = '/api/v1';

  /**
   * GET JSON avec retry (backoff simple) et timeout. Pas de retry sur une
   * erreur HTTP 4xx (le serveur a répondu, retenter ne changera rien) —
   * uniquement sur timeout/erreur réseau, où un aléa transitoire est
   * plausible.
   */
  async getJson<T>(
    path: string,
    options?: { timeoutMs?: number; retries?: number },
  ): Promise<ApiResult<T>> {
    if (!navigator.onLine) {
      return { ok: false, error: { kind: 'offline' } };
    }

    const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const retries = options?.retries ?? DEFAULT_RETRIES;
    let lastError: ApiError = { kind: 'network' };

    for (let attempt = 0; attempt <= retries; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const response = await fetch(`${this.baseUrl}${path}`, {
          credentials: 'include',
          signal: controller.signal,
        });
        clearTimeout(timer);

        if (!response.ok) {
          lastError = await httpError(response);
          if (response.status >= 400 && response.status < 500) break;
        } else {
          return { ok: true, data: (await response.json()) as T };
        }
      } catch {
        clearTimeout(timer);
        lastError = controller.signal.aborted ? { kind: 'timeout' } : { kind: 'network' };
      }

      if (attempt < retries) {
        await sleep(RETRY_DELAY_MS * (attempt + 1));
      }
    }

    return { ok: false, error: lastError };
  }

  /**
   * Requête JSON quelconque (POST/PUT/DELETE...), sans retry : contrairement
   * à un GET, rejouer une écriture n'est pas anodin — une requête mutative
   * dont on ne sait pas si elle a abouti ne doit pas être relancée
   * automatiquement.
   *
   * Ajoute le jeton CSRF double-submit (`X-CSRF-Token`) attendu par les routes mutatives de
   * l'API d'authentification (voir functions/api/_auth.ts) : il est lu dans le cookie
   * `__Host-wc_csrf` (ou `wc_csrf`, ancien nom, voir `readCsrfCookie`), seul cookie
   * d'authentification lisible en JS — le cookie de session est `httpOnly`.
   */
  async requestJson<T>(
    path: string,
    options: { method: string; body?: unknown; timeoutMs?: number },
  ): Promise<ApiResult<T>> {
    if (!navigator.onLine) {
      return { ok: false, error: { kind: 'offline' } };
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
    const headers: Record<string, string> = {};
    const csrf = readCsrfCookie();
    if (csrf) headers['X-CSRF-Token'] = csrf;
    if (options.body !== undefined) headers['content-type'] = 'application/json';

    try {
      const response = await fetch(`${this.baseUrl}${path}`, {
        method: options.method,
        credentials: 'include',
        signal: controller.signal,
        headers,
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      });
      clearTimeout(timer);

      if (!response.ok) {
        return { ok: false, error: await httpError(response) };
      }
      // 204 ou corps vide : renvoyer `undefined` plutôt que planter sur un JSON absent.
      const text = await response.text();
      return { ok: true, data: (text ? JSON.parse(text) : undefined) as T };
    } catch {
      clearTimeout(timer);
      return {
        ok: false,
        error: controller.signal.aborted ? { kind: 'timeout' } : { kind: 'network' },
      };
    }
  }
}

/** Plafond d'un `Retry-After` honoré : au-delà, une valeur aberrante bloquerait la file des heures. */
const MAX_RETRY_AFTER_MS = 60 * 60_000;

async function httpError(response: Response): Promise<ApiError> {
  const error: ApiError = { kind: 'http', status: response.status };
  const retryAfterMs = parseRetryAfterMs(response.headers?.get('Retry-After') ?? null);
  if (retryAfterMs !== undefined) error.retryAfterMs = retryAfterMs;
  if (response.status === 403) {
    try {
      const body = (await response.clone().json()) as { code?: unknown };
      if (typeof body?.code === 'string') error.code = body.code;
    } catch {
      // Corps absent ou non JSON : pas de code applicatif.
    }
  }
  return error;
}

/** `Retry-After` : nombre de secondes ou date HTTP (RFC 9110, section Retry-After), borné à `MAX_RETRY_AFTER_MS`. */
export function parseRetryAfterMs(
  header: string | null,
  nowMs: number = Date.now(),
): number | undefined {
  if (header === null) return undefined;
  const trimmed = header.trim();
  if (!trimmed) return undefined;
  let ms: number;
  if (/^\d+$/.test(trimmed)) {
    ms = Number(trimmed) * 1000;
  } else {
    const date = Date.parse(trimmed);
    if (Number.isNaN(date)) return undefined;
    ms = date - nowMs;
  }
  return Math.min(Math.max(ms, 0), MAX_RETRY_AFTER_MS);
}

/**
 * Noms possibles du cookie CSRF posé par l'API (voir server/auth/cookies.ts) — non `httpOnly` par
 * conception. Le préfixe `__Host-` (cookie lié à l'hôte, `Secure`, `Path=/`, sans `Domain`) est
 * prioritaire ; l'ancien nom reste lu pour la transition (session ouverte avant le renommage).
 */
const CSRF_COOKIE_NAMES = ['__Host-wc_csrf', 'wc_csrf'] as const;

export function readCsrfCookie(cookieString: string = document.cookie): string | null {
  const found = new Map<string, string>();
  for (const part of cookieString.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const name = part.slice(0, eq).trim();
    if ((CSRF_COOKIE_NAMES as readonly string[]).includes(name) && !found.has(name)) {
      try {
        found.set(name, decodeURIComponent(part.slice(eq + 1).trim()));
      } catch {
        // Valeur mal encodée : ignorée, on tente l'autre nom.
      }
    }
  }
  for (const name of CSRF_COOKIE_NAMES) {
    const value = found.get(name);
    if (value) return value;
  }
  return null;
}
