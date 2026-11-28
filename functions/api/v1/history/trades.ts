import type { PagesFunction } from '@cloudflare/workers-types';
import { and, desc, eq, inArray } from 'drizzle-orm';
import { createDb } from '../../../../server/db/client';
import { tradeItems, trades } from '../../../../server/db/schema';
import {
  MAX_HISTORY_BATCH,
  encodePageCursor,
  parsePageQuery,
} from '../../../../server/history/page-query';
import { beforeCursor } from '../../../../server/history/page-cursor';
import { authenticate, json, jsonError, unauthenticated } from '../../_auth';
import type { Env } from '../../_types';

/**
 * Historique d'échanges du compte, en lecture seule (récupération par l'overlay pendant la période
 * d'import) : lecture paginée par curseur, la plus récente d'abord. Le nom du partenaire d'échange
 * est une donnée de tiers, indissociable de l'événement lui-même.
 */

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const auth = await authenticate(context.request, context.env);
  if (!auth) return unauthenticated();

  const query = parsePageQuery(new URL(context.request.url).searchParams);
  if (!query.ok) return jsonError(query.error, 400);

  const db = createDb(context.env.DATABASE_URL);
  const where = and(
    eq(trades.userId, auth.user.id),
    beforeCursor(trades.occurredAt, trades.id, query.value),
  );

  const rows = await db
    .select()
    .from(trades)
    .where(where)
    .orderBy(desc(trades.occurredAt), desc(trades.id))
    .limit(query.value.limit);

  const items =
    rows.length > 0
      ? await db
          .select()
          .from(tradeItems)
          .where(
            inArray(
              tradeItems.tradeId,
              rows.map((row) => row.id),
            ),
          )
      : [];

  const itemsByTrade = new Map<number, typeof items>();
  for (const item of items) {
    const list = itemsByTrade.get(item.tradeId) ?? [];
    list.push(item);
    itemsByTrade.set(item.tradeId, list);
  }

  return json({
    entries: rows.map((row) => {
      const lines = (itemsByTrade.get(row.id) ?? []).sort((a, b) => a.lineIndex - b.lineIndex);
      return {
        clientKey: row.clientKey,
        peerName: row.peerName,
        selfName: row.selfName,
        occurredAt: row.occurredAt.toISOString(),
        kamasAcquired: row.kamasAcquired,
        kamasGiven: row.kamasGiven,
        gameServer: row.gameServer,
        acquired: lines
          .filter((line) => line.direction === 'acquired')
          .map((line) => ({
            itemId: line.itemId,
            itemName: line.itemName,
            quantity: line.quantity,
          })),
        given: lines
          .filter((line) => line.direction === 'given')
          .map((line) => ({
            itemId: line.itemId,
            itemName: line.itemName,
            quantity: line.quantity,
          })),
      };
    }),
    nextBefore:
      rows.length === query.value.limit
        ? encodePageCursor(rows[rows.length - 1].occurredAt, rows[rows.length - 1].id)
        : null,
    maxBatch: MAX_HISTORY_BATCH,
  });
};
