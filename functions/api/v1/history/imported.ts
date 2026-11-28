import type { PagesFunction } from '@cloudflare/workers-types';
import { enforceUserRateLimit, internalErrorResponse } from '../../../../server/http/api-guards';
import { authenticate, json, jsonError, requireCsrf, unauthenticated } from '../../_auth';
import type { Env } from '../../_types';

/**
 * POST /api/v1/history/imported — l'overlay confirme qu'il a récupéré TOUT l'historique en ligne
 * du compte (les quatre `GET /api/v1/history/*` parcourus jusqu'au bout, sans erreur) avant de
 * passer en 100 % local. Pose `users.history_imported` (migration 0040) : le mainteneur sait ainsi
 * quels comptes prévenir par e-mail avant l'arrêt du service (requête dans server/README.md).
 *
 * Contrat figé, appelé tel quel par l'overlay avec `Authorization: Bearer <jeton natif>` :
 * corps ignoré (`{}`), `200 {"ok":true}`, 401 sans session valide, 403 si une session de
 * navigateur n'envoie pas son jeton CSRF (les porteurs natifs en sont exemptés, `isCsrfExempt`),
 * 429 au-delà de `HISTORY_IMPORTED_RULE`. Idempotent : un nouvel import refait le même appel.
 */
export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const auth = await authenticate(context.request, context.env);
    if (!auth) return unauthenticated();
    if (!(await requireCsrf(context.request, auth))) return jsonError('jeton CSRF invalide', 403);
    const limited = await enforceUserRateLimit(auth.store, 'history:imported', auth.user.id);
    if (limited) return limited;

    await auth.store.markHistoryImported(auth.user.id);
    return json({ ok: true });
  } catch (error) {
    return internalErrorResponse('history:imported', error);
  }
};
