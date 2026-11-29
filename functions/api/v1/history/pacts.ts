import type { PagesFunction } from '@cloudflare/workers-types';
import { and, desc, eq, inArray } from 'drizzle-orm';
import { createDb } from '../../../../server/db/client';
import { pactExtractionItems, pactExtractions } from '../../../../server/db/schema';
import {
  MAX_HISTORY_BATCH,
  encodePageCursor,
  parsePageQuery,
} from '../../../../server/history/page-query';
import { beforeCursor } from '../../../../server/history/page-cursor';
import { authenticate, json, jsonError, unauthenticated } from '../../_auth';
import type { Env } from '../../_types';

/**
 * Historique d'extractions de pacte du compte, en lecture seule (récupération par l'overlay pendant
 * la période d'import) : lecture paginée par curseur, la plus récente d'abord.
 */

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const auth = await authenticate(context.request, context.env);
  if (!auth) return unauthenticated();

  const query = parsePageQuery(new URL(context.request.url).searchParams);
  if (!query.ok) return jsonError(query.error, 400);

  const db = createDb(context.env.DATABASE_URL);
  const where = and(
    eq(pactExtractions.userId, auth.user.id),
    beforeCursor(pactExtractions.occurredAt, pactExtractions.id, query.value),
  );

  const rows = await db
    .select()
    .from(pactExtractions)
    .where(where)
    .orderBy(desc(pactExtractions.occurredAt), desc(pactExtractions.id))
    .limit(query.value.limit);

  const items =
    rows.length > 0
      ? await db
          .select()
          .from(pactExtractionItems)
          .where(
            inArray(
              pactExtractionItems.extractionId,
              rows.map((row) => row.id),
            ),
          )
      : [];

  const itemsByExtraction = new Map<number, typeof items>();
  for (const item of items) {
    const list = itemsByExtraction.get(item.extractionId) ?? [];
    list.push(item);
    itemsByExtraction.set(item.extractionId, list);
  }

  return json({
    entries: rows.map((row) => ({
      clientKey: row.clientKey,
      occurredAt: row.occurredAt.toISOString(),
      gameServer: row.gameServer,
      items: (itemsByExtraction.get(row.id) ?? [])
        .sort((a, b) => a.lineIndex - b.lineIndex)
        .map((line) => ({ itemId: line.itemId, itemName: line.itemName, quantity: line.quantity })),
    })),
    nextBefore:
      rows.length === query.value.limit
        ? encodePageCursor(rows[rows.length - 1].occurredAt, rows[rows.length - 1].id)
        : null,
    maxBatch: MAX_HISTORY_BATCH,
  });
};
