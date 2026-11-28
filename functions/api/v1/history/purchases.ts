import type { PagesFunction } from '@cloudflare/workers-types';
import { and, desc, eq } from 'drizzle-orm';
import { createDb } from '../../../../server/db/client';
import { purchases } from '../../../../server/db/schema';
import {
  MAX_HISTORY_BATCH,
  encodePageCursor,
  parsePageQuery,
} from '../../../../server/history/page-query';
import { beforeCursor } from '../../../../server/history/page-cursor';
import { authenticate, json, jsonError, unauthenticated } from '../../_auth';
import type { Env } from '../../_types';

/**
 * Historique d'achats du compte, en lecture seule (récupération par l'overlay pendant la période
 * d'import) : lecture paginée par curseur, la plus récente d'abord.
 */

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const auth = await authenticate(context.request, context.env);
  if (!auth) return unauthenticated();

  const query = parsePageQuery(new URL(context.request.url).searchParams);
  if (!query.ok) return jsonError(query.error, 400);

  const db = createDb(context.env.DATABASE_URL);
  const where = and(
    eq(purchases.userId, auth.user.id),
    beforeCursor(purchases.occurredAt, purchases.id, query.value),
  );

  const rows = await db
    .select()
    .from(purchases)
    .where(where)
    .orderBy(desc(purchases.occurredAt), desc(purchases.id))
    .limit(query.value.limit);

  return json({
    entries: rows.map((row) => ({
      clientKey: row.clientKey,
      itemId: row.itemId,
      itemName: row.itemName,
      quantity: row.quantity,
      totalCost: row.totalCost,
      occurredAt: row.occurredAt.toISOString(),
      gameServer: row.gameServer,
    })),
    nextBefore:
      rows.length === query.value.limit
        ? encodePageCursor(rows[rows.length - 1].occurredAt, rows[rows.length - 1].id)
        : null,
    maxBatch: MAX_HISTORY_BATCH,
  });
};
