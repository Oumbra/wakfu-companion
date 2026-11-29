---
paths:
  - "server/**"
  - "functions/**"
  - "src/app/features/legal/**"
  - "src/app/features/native-pair/**"
---

# user-data-legal

Portée : données des anciens comptes, API restante, purges RGPD et textes légaux.

## Période d'import (jusqu'à janvier 2027)

- Le site n'accepte plus de nouvel historique ni de réglages. L'API restante sert uniquement à la
  récupération de l'historique par l'overlay : OAuth (`auth/[provider]/start|callback`),
  `auth/me`, appairage natif (`auth/native/*`), lecture paginée `GET /history/{fights,purchases,
  trades,pacts}`, `POST /history/imported` (colonne `users.history_imported`), `GET /settings`
  (lecture seule : les overlays installés avant le 2026-11-29 y valident leur jeton, l'overlay à
  jour y copie une fois roster, profil d'alertes et recherches de chat), plus
  `overlay/latest` et `overlay/download/[platform]` (publics).
- Une seule base : la production. La preview (`claude/dev`) n'a plus ni base, ni OAuth, ni secret
  applicatif depuis le 2026-11-29 : `/pair` et les routes d'auth et d'historique ne se testent plus
  qu'en local (`npm start`).
- **Ne jamais modifier le schéma ni les migrations** (`server/db/`) pendant cette période : la
  base de production reste celle des comptes à migrer. Aucun script n'est à lancer sur la base
  sans demande explicite.
- À la fin de la période : arrêt des Functions d'auth et d'historique, suppression de la base
  Neon, des workflows RGPD et de la section correspondante des textes légaux.

## Textes légaux

- Pages Angular en français dans `src/app/features/legal/` (texte en dur, plus de
  `translations.ts`). Toute évolution des données ou des connexions de l'overlay ou du site se
  reporte dans la politique de confidentialité, avec la date « Dernière mise à jour ».
- La politique décrit les fichiers locaux de l'overlay et ses connexions (GitHub, wakassets, CDN
  de l'overlay) : à relire quand l'overlay change.

## Purges et demandes d'exercice des droits

- Les délais font autorité dans `server/auth/flow.ts` et `server/auth/rate-limit.ts`. La passe
  planifiée quotidienne (`runFullPurge`, `.github/workflows/rgpd-purges.yml`) reste active tant
  que la base existe.
- **Retrait du pseudonyme d'un joueur tiers** : `npm run main:erase:third-party-name -- --name
  "Pseudo"` pour l'inventaire, `--apply` pour écrire. Consigner chaque demande dans le registre du
  responsable (hors dépôt).
- **Suppression d'un ancien compte** : sur demande par e-mail (plus d'interface sur le site).

## Données réelles dans le dépôt (public)

- `tools/check-fixtures.mjs` refuse jeton de session, chemin `C:\Users\<nom>`, IP privée et
  identifiant de compte Ankama dans le code (`src/`, `server/`, `functions/`, `tools/`) — hook
  `pre-commit` et CI.
