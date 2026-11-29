import type { PagesFunction } from '@cloudflare/workers-types';
import { and, desc, eq, inArray } from 'drizzle-orm';
import { createDb } from '../../../../server/db/client';
import { fightLoot, fightParticipants, fights } from '../../../../server/db/schema';
import {
  MAX_HISTORY_BATCH,
  encodePageCursor,
  parsePageQuery,
} from '../../../../server/history/page-query';
import { beforeCursor } from '../../../../server/history/page-cursor';
import { authenticate, json, jsonError, unauthenticated } from '../../_auth';
import type { Env } from '../../_types';

/**
 * Historique de combats du compte, en lecture seule : lecture paginée par curseur
 * (`?limit=&before=`), la plus récente d'abord. Sert à la récupération de l'historique par
 * l'overlay pendant la période d'import ; le site n'accepte plus de nouvel historique.
 */

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const auth = await authenticate(context.request, context.env);
  if (!auth) return unauthenticated();

  const query = parsePageQuery(new URL(context.request.url).searchParams);
  if (!query.ok) return jsonError(query.error, 400);

  const db = createDb(context.env.DATABASE_URL);
  const where = and(
    eq(fights.userId, auth.user.id),
    beforeCursor(fights.startedAt, fights.id, query.value),
  );

  const rows = await db
    .select()
    .from(fights)
    .where(where)
    .orderBy(desc(fights.startedAt), desc(fights.id))
    .limit(query.value.limit);

  const participants =
    rows.length > 0
      ? await db
          .select()
          .from(fightParticipants)
          .where(
            inArray(
              fightParticipants.fightId,
              rows.map((row) => row.id),
            ),
          )
      : [];

  // Ordre DÉTERMINISTE par position (`line_index`) : le client apparie les lignes de butin par
  // position quand il renvoie une correction depuis l'archive (voir `lineIndex` ci-dessous) —
  // sans `ORDER BY`, Postgres ne garantit aucun ordre.
  const loot =
    rows.length > 0
      ? await db
          .select()
          .from(fightLoot)
          .where(
            inArray(
              fightLoot.fightId,
              rows.map((row) => row.id),
            ),
          )
          .orderBy(fightLoot.fightId, fightLoot.lineIndex)
      : [];

  const participantsByFight = new Map<number, typeof participants>();
  for (const participant of participants) {
    const list = participantsByFight.get(participant.fightId) ?? [];
    list.push(participant);
    participantsByFight.set(participant.fightId, list);
  }

  const lootByFight = new Map<number, typeof loot>();
  for (const row of loot) {
    const list = lootByFight.get(row.fightId) ?? [];
    list.push(row);
    lootByFight.set(row.fightId, list);
  }

  return json({
    entries: rows.map((row) => ({
      clientKey: row.clientKey,
      startedAt: row.startedAt.toISOString(),
      durationMs: row.durationMs,
      won: row.won,
      turns: row.turns,
      totalDamage: row.totalDamage,
      xpGained: row.xpGained,
      kamasGained: row.kamasGained,
      gameServer: row.gameServer,
      dungeonId: row.dungeonId,
      dungeonRunKey: row.dungeonRunKey,
      challengesPassed: row.challengesPassed,
      challengesFailed: row.challengesFailed,
      fightType: row.fightType,
      participants: (participantsByFight.get(row.id) ?? []).map((participant) => ({
        side: participant.side,
        name: participant.name,
        monsterId: participant.monsterId,
        instanceIndex: participant.instanceIndex,
        className: participant.className,
        damage: participant.damage,
        defeated: participant.defeated,
        fled: participant.fled,
        spells: participant.spells,
        heal: participant.heal,
        armor: participant.armor,
        healSpells: participant.healSpells,
        armorSpells: participant.armorSpells,
        xpGained: participant.xpGained,
      })),
      loot: (lootByFight.get(row.id) ?? []).map((line) => ({
        // Champ additif (2026-09-23) : position stockée de la ligne, clé de l'upsert du butin.
        lineIndex: line.lineIndex,
        itemId: line.itemId,
        itemName: line.itemName,
        quantity: line.quantity,
      })),
    })),
    // Curseur de la page suivante : `null` quand la page n'est pas pleine, donc
    // qu'il n'y a plus rien derrière.
    nextBefore:
      rows.length === query.value.limit
        ? encodePageCursor(rows[rows.length - 1].startedAt, rows[rows.length - 1].id)
        : null,
    maxBatch: MAX_HISTORY_BATCH,
  });
};
