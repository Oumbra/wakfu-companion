import type { PagesFunction } from '@cloudflare/workers-types';
import { eq } from 'drizzle-orm';
import { createDb } from '../../../server/db/client';
import { userSettings } from '../../../server/db/schema';
import { internalErrorResponse } from '../../../server/http/api-guards';
import { authenticate, json, unauthenticated } from '../_auth';
import type { Env } from '../_types';

/**
 * GET /api/v1/settings — réglages d'un ancien compte (`user_settings`), en lecture seule.
 *
 * Gardé pendant la période de récupération (jusqu'à janvier 2027) pour deux raisons :
 * - les overlays déjà installés valident leur jeton par cette route au démarrage ;
 * - l'overlay à jour la lit une seule fois par poste pour remplir ses réglages locaux
 *   (roster, profil d'alertes, recherches de chat), qui n'existaient que sur le compte.
 *
 * L'écriture (`PATCH`/`PUT`) a été retirée le 2026-11-29 : Pages Functions répond 405.
 * Format de réponse inchangé depuis le lot 6, pour les overlays déjà installés.
 */
export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    const auth = await authenticate(context.request, context.env);
    if (!auth) return unauthenticated();

    const db = createDb(context.env.DATABASE_URL);
    const rows = await db.select().from(userSettings).where(eq(userSettings.userId, auth.user.id));

    const data: Record<string, unknown> = {};
    const updatedAtByKey: Record<string, string> = {};
    let updatedAt: string | null = null;
    for (const row of rows) {
      data[row.key] = row.value;
      const iso = row.updatedAt.toISOString();
      updatedAtByKey[row.key] = iso;
      if (!updatedAt || iso > updatedAt) updatedAt = iso;
    }

    return json({
      hasData: rows.length > 0,
      keys: Object.keys(data),
      data,
      updatedAt,
      updatedAtByKey,
    });
  } catch (error) {
    // Jamais le message Postgres au client : journalisé côté serveur, 500 générique.
    return internalErrorResponse('settings GET', error);
  }
};
