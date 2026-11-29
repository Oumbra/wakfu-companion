import type { PagesFunction } from '@cloudflare/workers-types';
import { jsonError } from './_auth';
import type { Env } from './_types';

/**
 * Repli de `/api/*` : toute route d'API inexistante répond 404 en JSON.
 *
 * Sans ce fichier, le catch-all de `public/_redirects` (`/* /index.html 200`) servait la page
 * Angular avec un code 200 pour une route d'API inconnue — notamment celles retirées le
 * 2026-11-29 (catalogue, réglages en écriture, `health`…) qu'appellent encore les overlays non
 * mis à jour : ils recevaient du HTML là où ils attendaient du JSON. Les routes réelles de
 * `functions/api/v1/` restent prioritaires (une route précise passe toujours avant `[[path]]`).
 */
export const onRequest: PagesFunction<Env> = async () => jsonError('route inconnue', 404);
