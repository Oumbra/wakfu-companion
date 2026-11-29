# Serveur — Cloudflare Pages Functions + Neon

## État au 2026-11-29 : API réduite à la récupération de l'historique

L'application web a été remplacée par l'overlay de bureau (dépôt `wakfu-companion-overlay`), qui
garde ses données sur l'ordinateur du joueur. Le serveur ne sert plus qu'à deux choses :

- **la page d'accueil** : `GET /api/v1/overlay/latest` (dernière version publiée et tailles des
  installeurs) et `GET /api/v1/overlay/download/{windows,linux}` (relais public du téléchargement
  GitHub Releases, sans connexion) ;
- **la récupération de l'historique des comptes non migrés, jusqu'à janvier 2027** : OAuth
  Discord/Google (`auth/[provider]/start|callback`), `GET /auth/me`, appairage natif
  (`auth/native/{pairing,pair,claim,poll,session}`), lecture paginée
  `GET /history/{fights,purchases,trades,pacts}`, `POST /history/imported` et `GET /settings` en
  lecture seule (validation du jeton des overlays installés avant le 2026-11-29, copie unique des
  anciens réglages dans l'overlay à jour).

Supprimés le 2026-11-29 : écriture de l'historique (`POST`/`DELETE` sur `/history/*`,
`history/stats`), écriture des réglages (`PATCH`/`PUT /settings`), catalogue (`catalog/*`, `items`, `monsters`,
`monster-families`, `monster-loot`, `dungeons`, `game-servers`), relais d'icônes (`icons`), jeton
d'application (`app/token`), gestion du compte (`auth/{logout,sessions,account,export}`) et
Turnstile, ainsi que les scripts d'import du catalogue et de rattrapage, et `GET /health` (appelé
par aucun workflow ni par l'overlay).

**Une seule base, la production.** L'environnement de preview (`claude/dev`) n'a plus de branche
Neon, d'applications OAuth ni de secret applicatif : il sert l'accueil, les pages légales et les
routes `overlay/*`, qui n'en ont pas besoin. `/pair` et les routes d'auth et d'historique y
répondent en erreur ; elles se testent en local. Les sections ci-dessous qui décrivent la branche
Neon de preview et les secrets `*_PREVIEW` sont historiques.

**Le schéma et les migrations (`server/db/`) restent inchangés** pendant la période de
récupération : la base de production est celle des comptes à migrer. Les purges RGPD planifiées
(`rgpd-purges.yml`) continuent. En janvier 2027 : arrêt des Functions d'auth et d'historique, puis
suppression de la base Neon.

La suite de ce document est l'historique des lots ; elle décrit aussi des fichiers et endpoints
qui n'existent plus.


Ce document couvre la mise en route pratique et les décisions d'architecture
réellement mises en œuvre.

## Architecture

- **Front + API dans le même projet Cloudflare Pages** (pas de Worker
  séparé) : le front statique (`dist/wakfu-companion/browser`) et l'API
  (`functions/api/v1/*`, convention Pages Functions par chemin de fichier)
  sont servis depuis la **même origine** — indispensable pour que le futur
  cookie de session (lot 5) soit _first-party_.
- **Base** : PostgreSQL géré par [Neon](https://neon.tech), gratuit jusqu'à
  0,5 Go. Une **branche Neon par environnement** (production / preview) —
  jamais la même base pour les deux.

## Driver DB : `@neondatabase/serverless` (mode HTTP), pas Hyperdrive

Deux options existaient pour se connecter à Postgres depuis le runtime Pages
Functions (edge, pas de socket TCP classique) :

1. **`@neondatabase/serverless`** en mode `neon-http` (une requête = un
   `fetch` HTTP vers l'API Neon) — **retenu**. Fonctionne nativement dans le
   runtime Workers, sans aucune configuration Cloudflare supplémentaire (pas
   de binding `wrangler.toml`, pas de compte Hyperdrive à activer). Limite
   connue : pas de vraies transactions interactives multi-requêtes (chaque
   requête est indépendante). Suffisant pour ce lot (lectures simples +
   migrations) ; à reconsidérer avec `neon-serverless` (WebSocket) le jour où
   un besoin transactionnel réel apparaît (lot 8 : idempotence
   combats/achats/échanges).
2. Cloudflare Hyperdrive + driver SQL standard (`pg`/`postgres.js`) — écarté
   pour l'instant : ajoute une étape de configuration Cloudflare
   supplémentaire (créer le binding Hyperdrive, le référencer dans
   `wrangler.toml`) sans bénéfice net à ce stade du projet.

Voir `server/db/client.ts` pour l'implémentation.

## Secrets nécessaires

À ajouter comme **secrets GitHub Actions** (`Settings → Secrets and
variables → Actions`) sur `oumbra/wakfu-companion` :

| Secret                  | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | Déjà en place (déploiement Pages). Permission _Cloudflare Pages: Edit_.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `CLOUDFLARE_ACCOUNT_ID` | Déjà en place.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `DATABASE_URL`          | Chaîne de connexion **poolée** (PgBouncer intégré Neon, host `...-pooler...`) de la branche **production**.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `DATABASE_URL_PREVIEW`  | Chaîne de connexion poolée d'une branche Neon **distincte**, dédiée à la preview (`claude/dev`) — jamais la branche production. **Sans données de production** (RGPD, `docs/analyse-rgpd.md` §9 point 2) : une branche enfant Neon copie les données du parent à sa création — créer la branche en **Schema-only** si le plan le propose, sinon exécuter aussitôt `TRUNCATE users, auth_rate_limits, oauth_authorizations, native_pairings CASCADE;` avant de brancher le secret. **Ne jamais utiliser _Reset from parent_** sur cette branche (recopie tous les comptes) ; en cas de dérive de schéma, recréer la branche selon la même règle. Constat du 2026-09-21 : la branche `Dev` actuelle ne contient que le compte de test du mainteneur. |

Secrets/variables supplémentaires du **lot 5** (authentification), tous
**optionnels** : tant qu'ils sont absents, `/api/v1/auth/{provider}/*` répond
`503 fournisseur non configuré` et l'application reste pleinement utilisable
en mode invité. Le workflow de déploiement les pousse seulement
s'ils sont définis, jamais en échec sinon.

| Secret / variable                                              | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DISCORD_CLIENT_ID_PREVIEW` / `DISCORD_CLIENT_SECRET_PREVIEW`  | Application Discord (_Developer Portal → Applications → OAuth2_). Redirect URI à déclarer : `<PUBLIC_BASE_URL>/api/v1/auth/discord/callback`.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `GOOGLE_CLIENT_ID_PREVIEW` / `GOOGLE_CLIENT_SECRET_PREVIEW`    | Identifiants OAuth 2.0 Google (_Google Cloud Console → API et services → Identifiants_). Redirect URI : `<PUBLIC_BASE_URL>/api/v1/auth/google/callback`.                                                                                                                                                                                                                                                                                                                                                                                            |
| `PUBLIC_BASE_URL_PREVIEW` (**variable** GitHub, pas un secret) | Origine publique stable de la preview, ex. `https://wakfu-companion.pages.dev`. Indispensable : une preview Cloudflare a aussi une URL **par déploiement** (`<hash>.wakfu-companion.pages.dev`), qui ne peut pas être déclarée chez le fournisseur.                                                                                                                                                                                                                                                                                                 |
| `RATE_LIMIT_SALT` / `RATE_LIMIT_SALT_PREVIEW`                  | Secret de pseudonymisation des adresses IP dans `auth_rate_limits` (`clientIpKey`, `server/auth/rate-limit.ts` — HMAC-SHA256 tronqué, jamais l'IP en clair ; RGPD art. 5.1.c, écart 4.4 de `docs/analyse-rgpd.md`). Une chaîne aléatoire quelconque (ex. `openssl rand -hex 32`). Optionnel : à défaut, `DATABASE_URL` sert de matière à clé, pour que le repli ne soit jamais un hachage non salé — un secret dédié reste préférable (rotation indépendante de la base). Le changer remet simplement les compteurs à zéro sur la fenêtre en cours. |

`DATABASE_URL`/`DATABASE_URL_PREVIEW` sont aussi transmis comme variable
d'environnement chiffrée du projet Cloudflare Pages (poussé à chaque
déploiement via `wrangler pages secret put`, voir
`.github/workflows/deploy-main.yml` pour la production et
`deploy-preview.yml` pour la preview) : c'est ce qui les rend
disponibles dans `context.env.DATABASE_URL` côté Pages Functions.

## Sécurité de la chaîne de déploiement (GitHub Actions)

Mise en place le 2026-09-23 (audit DevSecOps) :

- **Environnements GitHub** : `deploy-main.yml` et `rgpd-purges.yml` tournent
  dans l'environnement `production`, `deploy-preview.yml` dans `preview`, avec
  une garde `if: github.ref == ...` (main / claude/dev). La garde seule ne
  protège pas d'un workflow modifié sur une autre branche : la vraie barrière
  est la **règle de branche de l'environnement** et le fait que les secrets
  vivent **dans l'environnement**, plus au niveau du dépôt (réglage manuel,
  ci-dessous).
- **Prod conditionnée à la CI** : `deploy-main.yml` appelle `ci.yml`
  (`workflow_call`, job `ci`) et son job de déploiement en dépend (`needs`) —
  aucune migration de la base de production si les tests/le build échouent.
- **Actions épinglées par SHA** (commentaire `# vX.Y.Z`), tenues à jour par
  Dependabot (`.github/dependabot.yml`, lu seulement sur `main`).
- **Jobs porteurs de secrets** : `npm ci --ignore-scripts` puis
  `npm rebuild esbuild workerd` (seuls scripts d'installation utiles), et
  `persist-credentials: false` sur tous les checkouts (aucun job ne pousse).

Réglages manuels (une fois) :

1. _Settings → Environments → New environment_ `production` : _Deployment
   branches and tags_ → **Selected branches** → `main` ; _Required reviewers_
   (soi-même) si l'on veut une validation humaine avant chaque déploiement —
   attention, `rgpd-purges.yml` utilise le même environnement : ses runs
   nocturnes attendraient alors eux aussi une approbation (sinon, lui dédier
   un environnement `production-purge` ne portant que `DATABASE_URL`).
   Fait le 2026-09-23 : `rgpd-purges.yml` utilise `production-purge` (règle de branche `main`,
   sans relecteur), dont `DATABASE_URL` est la chaîne du rôle `app_runtime` (point 6).
   Y créer les secrets `DATABASE_URL` (propriétaire, migrations seulement),
   `DATABASE_URL_APP` (rôle `app_runtime`, point 6), `CLOUDFLARE_API_TOKEN` (jeton prod),
   `CLOUDFLARE_ACCOUNT_ID`, `RATE_LIMIT_SALT`, `APP_TOKEN_SECRET`,
   `TURNSTILE_SECRET_KEY`, `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`,
   `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` et les variables
   `TURNSTILE_SITE_KEY`, `PUBLIC_BASE_URL`.
2. Environnement `preview` : branche `claude/dev` uniquement. Secrets
   `DATABASE_URL_PREVIEW`, `DATABASE_URL_APP_PREVIEW`, `CLOUDFLARE_API_TOKEN` (jeton preview distinct),
   `CLOUDFLARE_ACCOUNT_ID`, `RATE_LIMIT_SALT_PREVIEW`,
   `APP_TOKEN_SECRET_PREVIEW`, `TURNSTILE_SECRET_KEY_PREVIEW`,
   `DISCORD_CLIENT_ID_PREVIEW`, `DISCORD_CLIENT_SECRET_PREVIEW`,
   `GOOGLE_CLIENT_ID_PREVIEW`, `GOOGLE_CLIENT_SECRET_PREVIEW` ; variables
   `TURNSTILE_SITE_KEY_PREVIEW`, `PUBLIC_BASE_URL_PREVIEW`. Mêmes noms que
   dans les workflows : aucune modification de YAML nécessaire.
3. Vérifier un déploiement de chaque côté, **puis supprimer les secrets et
   variables de dépôt** correspondants (_Secrets and variables → Actions_) :
   tant qu'ils existent, tout workflow de n'importe quelle branche peut les
   lire.
4. Protection de `main` (_Settings → Rules → Rulesets_ ou _Branches_) :
   PR obligatoire, check requis `test` (job de `ci.yml`), pas de force-push
   ni de suppression.
5. Cloudflare : deux jetons API (_My Profile → API Tokens_), permission
   _Account → Cloudflare Pages → Edit_ limitée au compte, avec filtre d'IP
   client si souhaité et date d'expiration. Limite : Cloudflare ne sait pas
   restreindre un jeton Pages à une branche — le jeton preview peut
   techniquement déployer en production ; la séparation apporte la révocation
   indépendante et la traçabilité, pas une isolation stricte (qui
   demanderait un projet Pages distinct pour la preview).
6. Neon, sur chaque branche (production et preview) : rôle `app_runtime` pour les Functions,
   limité aux lectures et écritures. Le code serveur n'exécute aucune DDL (`CREATE`,
   `TRUNCATE`, `LOCK`...) : seules les migrations en ont besoin, avec le propriétaire.
   Rôle créé dans la console Neon (_Roles → New role_), puis :

   ```sql
   GRANT USAGE ON SCHEMA public TO app_runtime;
   GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO app_runtime;
   GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO app_runtime;
   ALTER DEFAULT PRIVILEGES FOR ROLE neondb_owner IN SCHEMA public
     GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_runtime;
   ALTER DEFAULT PRIVILEGES FOR ROLE neondb_owner IN SCHEMA public
     GRANT USAGE, SELECT ON SEQUENCES TO app_runtime;
   ```

   Sa chaîne poolée va dans `DATABASE_URL_APP` / `DATABASE_URL_APP_PREVIEW`. Les workflows
   de déploiement la poussent comme `DATABASE_URL` des Functions et échouent si elle manque.
   `DATABASE_URL` / `DATABASE_URL_PREVIEW` (propriétaire) restent requis pour les migrations.

HSTS : `max-age` 2 ans + `includeSubDomains` dans `public/_headers`, **sans
`preload`** — l'inscription sur hstspreload.org (domaine personnalisé
uniquement, pas `*.pages.dev`) engage durablement tous les sous-domaines et
se défait en plusieurs mois : décision manuelle.

## Migrations

Outil : [drizzle-kit](https://orm.drizzle.team/kit-docs/overview). Schéma
dans `server/db/schema.ts`, migrations versionnées dans
`server/db/migrations/`.

```bash
# Après une modification de server/db/schema.ts : génère un nouveau fichier SQL
DATABASE_URL=... npm run db:generate

# Applique les migrations en attente (fait automatiquement en CI avant chaque déploiement)
DATABASE_URL=... npm run db:migrate
```

`DATABASE_URL` doit pointer vers la branche Neon de l'environnement ciblé
(jamais la production quand on teste en local).

### Retour arrière : pas en deçà de la migration 0035

Les migrations ne s'appliquent que vers l'avant ; elles sont faites pour que le code **précédent**
tourne encore sur le schéma **suivant** (colonnes ajoutées nullables, contraintes `NOT VALID`).
Exception : `0035_fight_participants_pk` change la clé primaire de `fight_participants`. Le code
d'avant cette migration écrit ses participants avec `ON CONFLICT (fight_id, side, name,
instance_index)`, qui n'existe plus : chaque envoi de combat échouerait en `42P10` (« there is no
unique or exclusion constraint matching the ON CONFLICT specification »). Conséquences :

- **ne jamais redéployer** un commit antérieur à 0035 sur une base qui l'a reçue (rollback
  Cloudflare Pages compris) ; revenir en arrière = redéployer un commit postérieur qui annule la
  régression ;
- pendant le déploiement qui applique 0035, les anciennes Functions encore en service peuvent
  répondre 500 aux envois de combats le temps de la bascule ; le client les garde en file et
  les renvoie (aucune perte).

Audit du 2026-09-23 (S9). Une prochaine migration de ce type se fera en deux temps (ajout de la
nouvelle contrainte, déploiement du code, retrait de l'ancienne au déploiement suivant).

## Endpoints actuels

- `GET /api/v1/health` — état du serveur + connectivité DB (`SELECT 1`). `no-store` ; depuis le
  2026-09-23, le message d'erreur de la base n'est plus renvoyé (`db: 'error'` seulement, détail
  dans les journaux Cloudflare via `console.error`).
- `GET /api/v1/game-servers` — liste des serveurs de jeu (table
  `game_servers`, jamais compilée en dur côté client).
- **Routes référentiel réservées au site et à l'overlay** (2026-09-20,
  `docs/analyse-cgu-2026-09-21.md`, recommandation 4 — licence de données WAKFU § 1-2,
  pas de sous-licence) : `catalog/*`, `items/{id}`, `monsters/{id}`,
  `monster-loot`, `monster-families`, `dungeons` et `icons/*` passent par
  `rejectUnknownCaller` (`functions/api/_caller.ts`, logique pure dans
  `server/http/caller.ts`, testée) : deux signatures et seulement deux
  (décision du mainteneur, ni `Referer` ni `User-Agent`) — le site par
  `Sec-Fetch-Site: same-origin` (relayé tel quel par le proxy `ng serve`,
  valable sur les previews Pages), l'overlay par une session valide en
  `Authorization: Bearer` (il envoie son jeton sur ces routes depuis le
  2026-09-20, `overlay-sync/src/client.rs`). Tout autre appelant : 403. **Complété le
  2026-09-21** : sur les routes de données (pas le relais d'icônes), le site
  doit en plus présenter le jeton d'application, point suivant.
- **Jeton d'application du site** (2026-09-21, `docs/analyse-cgu-2026-09-21.md`,
  recommandation 4, options B + C ; logique pure dans `server/http/app-token.ts`
  et `server/http/turnstile.ts`, testées) : `Sec-Fetch-Site` seul est un
  en-tête qu'un client non navigateur écrit librement. Les routes `catalog/*`,
  `items/{id}`, `monsters/{id}`, `monster-loot`, `monster-families` et
  `dungeons` exigent donc aussi le cookie `wc_app` (`HttpOnly`, `Secure`,
  `SameSite=Strict`, `Path=/api/v1`, 12 h) : un jeton
  `<issuedAtMs>.<HMAC-SHA256>` signé avec `APP_TOKEN_SECRET` (à défaut
  `DATABASE_URL` comme matière à clé, même repli que `RATE_LIMIT_SALT`), sans
  état en base. Sans cookie valide, la route répond 403 avec le code
  `app_token_required` ; `ApiClientService` (client) redemande alors un jeton
  et rejoue la requête une fois. Un navigateur connecté (cookie de session)
  et l'overlay (`Bearer`) passent sans jeton d'application. Le relais
  `icons/*` ne l'exige pas (`rejectUnknownCaller(..., { appToken: false })`) :
  une `<img>` peut partir avant que le jeton n'existe, et ces fichiers sont
  publics sur wakassets.
  - `GET /api/v1/app/token` — `{ siteKey, ttlSeconds, hasToken }` (same-origin
    requis). `siteKey` = clé de site Cloudflare Turnstile, `null` si Turnstile
    n'est pas configuré.
  - `POST /api/v1/app/token` — corps `{ turnstileToken }` ; quand
    `TURNSTILE_SECRET_KEY` est posé, vérifie le jeton auprès de `siteverify`
    (`success`, `action` = `app-token`, `hostname` ∈ {hôte de `PUBLIC_BASE_URL`,
    hôte de la requête}, échec réseau = refus) puis pose le cookie et répond
    `{ ok, expiresAt }`. 403 `turnstile_failed` sinon. Sans clé de site NI secret
    (développement local sans `.dev.vars` dédié) : jeton émis sans
    vérification ; l'un sans l'autre : 503. Limité par IP (`APP_TOKEN_RULE`,
    20 par 10 min, même table `auth_rate_limits` que les routes `/auth/*`) :
    429 au-delà — c'est ce qui borne le coût `siteverify` et le « farming » de
    cookies, le rate limiting de zone Cloudflare n'étant pas disponible sur le
    plan du projet (voir ci-dessous).
  - Côté client : `src/app/core/api/app-token.service.ts` — `ensure()` au
    démarrage (`App.ngOnInit`), widget Turnstile en `appearance:
'interaction-only'` (invisible sauf interaction requise) dans un conteneur
    fixé en bas à droite, échéance mémorisée en `localStorage` (le cookie est
    `HttpOnly`, jamais lu). Délai d'abandon 12 s, porté à 3 min dès que
    Turnstile signale un défi interactif (`before-interactive-callback`) : la
    case à cocher apparaît en bas à droite et la personne doit avoir le temps
    de la voir — un navigateur automatisé (Playwright, headless) reçoit
    systématiquement ce défi, ce qui rend le flux invérifiable de bout en bout
    autrement que dans un navigateur réel (clés de test : `3x…FF` force le
    défi interactif en local). CSP : `script-src` et `frame-src` autorisent
    `https://challenges.cloudflare.com` (`public/_headers`). Politique de
    confidentialité § 2 mise à jour dans les 4 locales.
  - Configuration : widget Turnstile créé dans le tableau de bord Cloudflare
    (Turnstile → Add widget, mode _Managed_, domaines `wakfu-companion.com` pour
    la prod et `wakfu-companion.pages.dev` pour la preview — un widget par
    environnement), puis variable GitHub `TURNSTILE_SITE_KEY`(`_PREVIEW`) et
    secrets `TURNSTILE_SECRET_KEY`(`_PREVIEW`), `APP_TOKEN_SECRET`(`_PREVIEW`)
    (`openssl rand -hex 32`), poussés par les workflows comme les autres. En
    local, les clés de test Cloudflare (`TURNSTILE_SITE_KEY=1x00000000000000000000AA`,
    `TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA` dans `.dev.vars`)
    exercent tout le circuit : pour ces seuls secrets, `action` et `hostname`
    ne sont pas contrôlés (réponse de démonstration de Cloudflare).
  - **Rate limiting de périphérie (option A)** : non retenu — le réglage
    _Security_ → _WAF_ → _Rate limiting rules_ n'est pas disponible sur le plan
    Cloudflare du projet (constat du mainteneur, 2026-09-21). Ce que ça aurait
    apporté (freiner un flot de requêtes avant l'exécution des fonctions) n'a
    pas d'équivalent en code : une fonction doit s'exécuter pour refuser. Le
    risque résiduel est donc un coût (quota d'invocations Pages, compute Neon)
    en cas de flot, pas une redistribution des données — celle-ci est couverte
    par le jeton d'application + Turnstile, et l'émission du jeton est limitée
    par IP dans le code (ci-dessus). `RATE_LIMIT_SALT`/`auth_rate_limits`
    (`server/auth/rate-limit.ts`) sont ce mécanisme en base, pas un réglage
    Cloudflare. _Bot Fight Mode_ (_Security_ → _Bots_, disponible en gratuit) est
    à essayer avec prudence : il peut défier l'overlay (client Rust, pas un
    navigateur) et n'est pas configurable par chemin — vérifier l'overlay après
    activation, désactiver s'il est bloqué.
- `GET /api/v1/catalog/version` — métadonnées du dernier import catalogue
  (voir plus bas).
- `GET /api/v1/catalog/` — index compact objets+monstres, gzip (surtout
  **pas** `/catalog/index` — voir gotcha ci-dessous).
- `GET /api/v1/catalog/search?q=&locale=fr|en|es|pt&kind=item|monster` —
  recherche serveur par sous-chaîne (ILIKE), 30 résultats max. `q` : 2 à 64 caractères (400
  sinon, y compris vide), métacaractères `\ % _` échappés (`server/catalog/params.ts`).
- `GET /api/v1/items/{id}` / `GET /api/v1/monsters/{id}` — détail complet
  (`id` = id Ankama).
- `GET /api/v1/dungeons` — liste complète (151 lignes, pas de format
  compact — volume négligeable), pour `findWakfuDungeonByBossMonsterId`
  côté client (lot 3.1).
- `GET /api/v1/icons/{folder}/{file}.png` — **relais d'icônes `wakassets`**
  pour l'overlay de bureau (2026-09-19, constat C10 de `docs/analyse-rgpd.md`
  du dépôt `wakfu-companion-overlay`) **et pour le site** (2026-09-20 : plus
  aucune image `vertylo.github.io` chargée directement par le navigateur —
  helper unique `src/app/core/utils/wakassets-url.util.ts`, `pictureUrl` des
  donjons/familles réécrites à l'ingestion dans `CatalogService`, origine
  retirée d'`img-src` dans `public/_headers`) : `folder` parmi `items`,
  `monsters`, `monsterIllustrations`, `bossIllustrations`, `monstersfamily`,
  `rarities`, `itemTypes`, `spells`, `icons`, `aptitudes` ; fichier
  `<nombre>.png` (négatif accepté : `itemTypes/-1.png`) ou `<mot court en
minuscules>.png` (`default.png`, `di.png`) — tout le reste est un 400.
  Sans authentification, mais **réservé au site et à l'overlay** depuis le
  2026-09-20 (`docs/analyse-cgu-2026-09-21.md`, recommandation 8 : ne pas devenir un
  CDN public d'images du jeu) — même garde `rejectUnknownCaller` que les
  routes référentiel ci-dessus, 403 sinon, et `access-control-allow-origin:
*` a disparu. Réponse mise en cache à la périphérie
  (`caches.default`, une semaine pour une icône, une heure pour un 404
  amont), aucun en-tête amont recopié. Ajouter un dossier côté client sans
  l'ajouter à `ALLOWED_FOLDERS` = 400 silencieux, image jamais affichée.
  Logique pure dans `server/icons/proxy.ts` (testée).
  **En production et en preview, ce n'est plus la Function qui répond**
  (2026-09-23) : chaque icône coûtait une invocation, même servie depuis le
  cache, et le quota quotidien du compte a été dépassé — projet en « Fail
  open », toute l'API renvoyait alors `index.html`. Les workflows de
  déploiement lancent `tools/bundle-wakassets-icons.mjs` après `ng build` :
  les mêmes dossiers (et le même filtre de noms) sont copiés en fichiers
  statiques sous `dist/.../api/v1/icons/`, un `_routes.json` exclut
  `/api/v1/icons/*` des Functions, et un `404.html` imbriqué garde un vrai 404
  pour une icône absente. Mêmes URLs pour le site et l'overlay ; la garde
  `rejectUnknownCaller` est remplacée par `Cross-Origin-Resource-Policy:
  same-origin` (`public/_headers`), cache navigateur d'une semaine. Nouvelles
  icônes `wakassets` : visibles au déploiement suivant. La Function reste pour
  `wrangler pages dev` sans ce script. Limite Pages : 20 000 fichiers par
  déploiement (≈ 15 200 aujourd'hui, le script échoue au-delà de 19 500).
- `GET /api/v1/overlay/latest` — **dernière version de l'overlay de bureau**
  (2026-09-27) : numéro, date, lien des notes et tailles par plateforme, lus
  dans le manifeste `latest.json` que le workflow `release.yml` du dépôt
  `wakfu-companion-overlay` publie à chaque Release (URL stable
  `releases/latest/download/latest.json`, hors API GitHub, donc sans quota —
  le même manifeste que l'overlay lit pour se mettre à jour). Public, gardé
  5 minutes en cache périphérique. Aucune modification à faire ici à chaque
  Release.
- `GET /api/v1/overlay/download/{windows|linux}` — **binaire de la dernière
  version, prêt à lancer** : l'asset gzip de la Release (`….exe.gz`, `….gz`,
  que l'Explorateur Windows n'ouvre pas) est relayé TEL QUEL avec
  `Content-Encoding: gzip` et `encodeBody: 'manual'` ; le navigateur le
  décompresse et enregistre `wakfu-companion-overlay.exe` /
  `wakfu-companion-overlay` (aucun coût CPU côté Worker, simple flux).
  Réservé aux comptes connectés (302 vers `/account` sinon), asset mis en cache
  un jour à la périphérie. Utilisé par l'encart « Overlay de bureau » de
  l'onglet Connexion ; sous Linux, l'encart propose surtout
  `public/overlay/install-linux.sh` (`curl … | sh` : lit le même manifeste chez
  GitHub, vérifie le SHA-256, installe dans `~/.local/bin` avec un raccourci
  dans le menu des applications). Logique pure dans `server/overlay/release.ts`
  (testée).
- `GET /api/v1/auth/{discord|google}/start` — démarre le flux OAuth
  (redirection 302, `state` + PKCE), `?redirect_to=/chemin` optionnel.
- `GET /api/v1/auth/{discord|google}/callback` — retour du fournisseur,
  échange du code côté serveur, pose du cookie de session, redirection vers
  l'application (`?login=ok` / `?login=error&reason=…`).
- `GET /api/v1/auth/me` — utilisateur courant, **401 si non connecté (cas
  normal : mode invité)**.
- `POST /api/v1/auth/logout` — révoque la session courante.
- `GET /api/v1/auth/sessions` — sessions actives ;
  `DELETE /api/v1/auth/sessions[?id=…]` — révoque une session précise, ou
  toutes. Une session **morte** (expirée, ou révoquée) n'est plus listée et
  sa ligne est **effacée 30 jours après** (`DEAD_SESSION_RETENTION_MS`,
  `server/auth/flow.ts::purgeDeadSessions` — limitation de la conservation,
  RGPD art. 5.1.e, 2026-09-19). Pas de cron sur Pages : le ménage se fait à
  l'occasion des appels qui touchent déjà à la table (connexion OAuth,
  appairage et rotation natifs, `GET`/`DELETE` ci-dessus, et le
  rafraîchissement quotidien de l'expiration glissante dans `resolveSession`,
  seul déclencheur pour un compte qui ne se reconnecte jamais mais dont
  l'overlay tourne). Le délai est annoncé dans la politique de confidentialité
  (section 5) : ne pas changer l'un sans l'autre.
  - Même mécanisme, un cran au-dessus, pour les **comptes inactifs** : un compte
    sans activité authentifiée depuis **12 mois** (`users.last_seen_at`, posé à
    la connexion OAuth et par le rafraîchissement quotidien de `resolveSession`,
    donc tenu vivant par un overlay qui tourne) est effacé en cascade
    (`INACTIVE_ACCOUNT_RETENTION_MS`, `purgeInactiveAccounts`, décision du
    responsable de traitement du 2026-09-20, politique §5). Les deux purges sont
    regroupées dans `runRetentionPurges`, toujours appelée APRÈS que l'activité
    du compte courant a été marquée — un compte ne peut pas être purgé par sa
    propre requête de retour. La migration `0030` a remis `last_seen_at` de tous
    les comptes existants à `now()` : le délai court depuis la mise en production
    de la règle. Pas de courriel d'avertissement (aucun prestataire d'envoi).
- `GET /api/v1/auth/export` — export RGPD des données de compte (droit d'accès
  et portabilité, art. 15/20) : ligne `users` avec ses dates, identités OAuth
  (identifiant chez le fournisseur compris), TOUTES les sessions encore en base
  (révoquées/remplacées/expirées incluses tant que `purgeDeadSessions` ne les a
  pas effacées — `GET /auth/sessions` ne montre que les vivantes), configuration
  avec horodatage par clé. **Sans l'historique**, volontairement : le client
  (`AccountExportService`) enchaîne les quatre `GET /api/v1/history/*` paginés
  (`limit=200`) jusqu'à épuisement pour composer le fichier — sérialiser des
  milliers de combats d'un bloc sortirait du budget CPU d'une Pages Function,
  alors que la pagination existante est déjà bornée. Le bouton « Exporter » de
  la page « Mon compte » produit ainsi `{ data: <configuration locale>, account:
<cette réponse + history> }` ; en invité, seulement `data`. Tout ou rien côté
  client : aucun fichier n'est écrit si une requête échoue.
- `DELETE /api/v1/auth/account` — suppression du compte (RGPD, cascade).
- `DELETE /api/v1/auth/native/session` — **le client natif (overlay) efface sa
  session** : porteur `Authorization: Bearer` obligatoire (jamais un cookie —
  un navigateur l'enverrait tout seul), la ligne de `sessions` est SUPPRIMÉE
  et non pas seulement marquée révoquée, et les appairages natifs périmés
  sont purgés au passage. Appelée par l'overlay à chaque déconnexion et par
  son bouton « Supprimer les données locales » (RGPD art. 17, constat C5 de
  `docs/analyse-rgpd.md` du dépôt `wakfu-companion-overlay`) : sans elle, un
  jeton effacé de la machine restait valide en base.
- `POST /api/v1/auth/native/session` — **rotation du jeton natif**
  (2026-09-19, même constat C5, « reste ouvert : la rotation ») : même porteur
  obligatoire, corps vide, réponse `{ token, issuedAt, expiresAt,
previousTokenValidUntil }`. Un jeton neuf de 30 jours glissants est émis
  pour le même compte et le même appareil ; l'ancienne session est
  **remplacée** (`sessions.superseded_at`, migration `0029`) et son expiration
  ramenée à 5 min (`NATIVE_SESSION_ROTATION_GRACE_MS`) : encore acceptée le
  temps que l'overlay persiste le nouveau jeton et que ses requêtes déjà
  parties aboutissent (un 401 côté overlay vaut « jeton refusé », donc
  déconnexion et purge locale — à ne jamais provoquer pour une course), mais
  plus jamais prolongée par l'expiration glissante, plus listée dans « Mon
  compte » (la nouvelle la représente), et toujours emportée par « déconnecter
  tous mes appareils ». Une rotation depuis un jeton déjà remplacé mais encore
  en grâce est admise (overlay planté entre la réponse et l'écriture au
  trousseau). Le rythme est laissé à l'overlay : le serveur ne force rien, un
  jeton jamais renouvelé reste un jeton de 30 jours glissants. Logique pure
  dans `server/auth/pairing.ts::rotateNativeSession` (testée).
  Depuis le 2026-09-23 (audit, #7/#8) : **403** si la session présentée n'est pas
  une session d'appairage natif (`isNativeSession` — un jeton de navigateur
  exfiltré et présenté en porteur ne s'échange plus contre des jetons neufs) ;
  **409** quand deux rotations du même jeton se croisent — le remplacement de
  l'ancienne session est conditionnel (`UPDATE ... WHERE superseded_at IS NULL
RETURNING`), la perdante efface la session qu'elle venait de créer
  (`NativeRotationConflictError`). Aucun effet sur l'overlay actuel, qui ne
  lance aucune rotation.

#### Échéance des sessions de l'overlay (plafond de 180 jours)

L'overlay ne fait **jamais** de rotation et ne gère pas encore le 401 (correctif
en cours côté overlay). Sa session vit donc par la seule **expiration glissante**
de `resolveSession` : chaque requête authentifiée la repousse à
`min(maintenant + 30 j, absolute_expires_at)` (au plus une écriture par jour),
sans rotation — vérifié par `pairing.spec.ts` (« session native sans rotation »).
Un overlay utilisé au moins une fois tous les 30 jours reste connecté jusqu'au
**plafond absolu** (`SESSION_MAX_LIFETIME_MS`, 180 jours après l'appairage), puis
reçoit 401 et doit être réappairé :

- sessions natives créées à partir du déploiement du 2026-09-23 :
  `absolute_expires_at` = appairage + 180 j → **2027-03-22 au plus tôt** ;
- sessions antérieures : la migration `0032` a posé `absolute_expires_at =
issued_at + 180 j`. L'appairage natif existe depuis le 2026-09-01 (premier
  commit de `native/pair.ts` ; le déploiement en production est postérieur) →
  **2027-02-28 au plus tôt** pour une session d'overlay (2027-02-06 pour une
  session de navigateur, l'authentification datant du 2026-08-10). Échéance
  réelle en base : `select min(absolute_expires_at) from sessions where
user_agent = 'native-overlay' and revoked_at is null and superseded_at is null;`.

L'overlay doit donc gérer le 401 (réappairage guidé) avant fin février 2027.

## Catalogue Ankama (objets/monstres/donjons/recettes)

### Le référentiel est un fichier local, pas un fetch

Le script d'import (`server/import/import-catalog.ts`) lit un référentiel
JSON local, hors dépôt (dossier ignoré par git), que le mainteneur met à
jour lui-même, très rarement. Le script ne contient aucune logique de
constitution de ce référentiel — seulement sa transformation vers les
tables (voir le commentaire de `normalizeRarity` sur l'identification des
objets "old", seule implémentation restante depuis la suppression des tables
embarquées côté client, lot 3.1 étape 8) — décision actée avec l'utilisateur.

Conséquence sur le déclenchement : **pas de cron, pas de workflow** — l'import
se lance à la main (`npm run main:catalog:import` / `dev:catalog:import`)
quand le référentiel a changé.

### Script d'import

`npm run catalog:import` (= `tsx server/import/import-catalog.ts`) :
remplacement complet des tables `items`/`monsters`/`dungeons`/`item_recipes`
à chaque exécution (DELETE puis INSERT par lots de 1000 lignes), pas de
diff incrémental. Réutilise scrupuleusement les règles déjà établies côté
client (exclusion des objets de rareté "old"), et dédoublonne les objets par
`(fr, rareté, gfxId)` avant insertion (`dedupeItemRows`, cas apparu en volume
le 2026-08-13 après un élargissement des sources du référentiel :
283 groupes de vrais doublons, même objet mais ankamaId différent) — pas de
déduplication par ankamaId seul, qui reste non fiable comme clé (voir le
commentaire de `server/db/schema.ts` sur la clé primaire synthétique
`items.pk` : ~142 objets sans ankamaId, 2 ids en collision).

Réutilise `server/db/client.ts` (driver `neon-http`, voir plus haut) : pas
de vraies transactions inter-requêtes ici non plus. Un échec en cours
d'exécution peut laisser une table partiellement vidée — risque jugé
acceptable vu la fréquence d'exécution très faible (import déclenché par un
humain, pas par du trafic utilisateur). À
revoir avec `neon-serverless` si ce script doit un jour tourner sans
supervision.

### Index compact : la cible de 400 Ko s'entend gzip, pas en JSON brut

Mesures réelles sur le référentiel actuel (11 032 objets hors "old", 851
monstres) :

|      | v1 (lot 2.2, FR seul) | v2 (lot 3.1, 4 langues) | v3 (+ family/isBoss/isArchi/isDominant) |
| ---- | --------------------- | ----------------------- | --------------------------------------- |
| Brut | ~463 Ko               | ~1,14 Mo                | ~1,15 Mo (+7,4 Ko)                      |
| Gzip | ~149 Ko               | ~348 Ko                 | ~349 Ko (+1,3 Ko)                       |

Le format `{id, nom normalisé, nom affichable, gfxId, rareté, hasRecipe}`
par objet suggéré par le prompt 2.2 pèserait plus de 1 Mo en JSON brut rien
que pour le nom FR (~11 700 entrées, mesuré). Choix faits pour rester
compact :

1. **Tuples plutôt qu'objets** — évite de répéter les clés `"id":`,
   `"gfxId":`... ~11 700 fois. Voir `server/catalog/compact-index.ts`.
2. **Pas de version "normalisée" séparée** : le client applique
   `normalizeWakfuName()` (déjà disponible,
   `src/app/core/utils/wakfu-name.util.ts`) à la volée — inutile de doubler
   la charge utile pour ça.
3. **4 langues quand même nécessaires** (v2, lot 3.1) : découvert en
   démarrant ce lot — `findWakfuItemEntry`/`findWakfuMonsterEntry` côté
   client doivent reconnaître un objet quel que soit son nom dans
   `wakfu.log`, qui dépend de la langue du client Wakfu de l'utilisateur
   (pas nécessairement le français). Le v1 (FR seul) du lot 2.2 ne le
   permettait pas — corrigé ici plutôt que découvert en aval.
4. **`wakassetsAvailable`/`pictureUrl`/`wakfuAvailable` volontairement
   absents** de l'index : `pictureUrl` n'est pas déductible du `gfxId` et
   alourdirait significativement l'index. Mesuré : seuls 1 objet sur
   10 890 et 9 monstres sur 851 n'ont PAS wakassets comme source d'image
   valide — le client (lot 3.1) essaie wakassets puis un CDN de repli
   inconditionnellement plutôt que de dépendre d'un flag, régression
   acceptée et quantifiée sur ces ~10 entrées (icône générique à la place).
5. **`family`/`isBoss`/`isArchi`/`isDominant` ajoutés côté monstres (v3,
   lot 3.1 étape 4)**, contrairement au point précédent : nécessaires à
   `resolveFightImageInfo` (illustration de l'historique de combat, voir
   `src/app/core/utils/fight-image.util.ts`) pour rester synchrone, et non
   déductibles du `gfxId` — impact mesuré négligeable (+7,4 Ko brut / +1,3 Ko
   gzip pour 851 monstres, voir tableau ci-dessus). En revanche PAS de
   `pictureUrl` monstre dans l'index : l'URL wakassets est construite côté
   client à partir du seul `gfxId` (`monsters/{gfxId}.png`, puis
   `monsterIllustrations/{gfxId}.png` en repli), comme les icônes. Jusqu'au
   2026-09-20 c'était l'URL officielle
   `https://static.ankama.com/wakfu/portal/game/monster/42/{gfxId}.png`
   (elle aussi déductible du `gfxId`, vérifié 851/851), abandonnée avec le
   contournement anti-hotlink `referrerpolicy="no-referrer"` qu'elle exigeait
   (voir `docs/analyse-cgu-2026-09-21.md`, recommandation 5).

**La compression gzip/brotli automatique de l'edge Cloudflare ramène le
transfert réel à ~348 Ko** — c'est ce qui est effectivement envoyé au
client, donc ce qui compte pour l'acceptation « index servi < 400 Ko » du
prompt 2.2. **PAS de compression manuelle côté Worker** (voir gotcha
ci-dessous) : l'endpoint renvoie le JSON brut, Cloudflare compresse
automatiquement à l'edge selon l'`Accept-Encoding` du client — seul
mécanisme dont la décompression côté navigateur est fiable via `fetch()`.
Chargé UNE FOIS au démarrage puis mis en cache IndexedDB côté client (lot
3.1, `core/api/catalog.service.ts`) : le poids réel supporté par
l'utilisateur au fil de la navigation est donc sans rapport avec la taille
brute de cette seule réponse.

`server/catalog/compact-index.ts` est **partagé** entre le script d'import
(calcule l'empreinte `indexHash` au moment de l'import) et l'endpoint
`GET /api/v1/catalog/` (sert le contenu réel) : les deux DOIVENT
produire des octets strictement identiques pour que `indexHash` reste une
empreinte fiable.

### ⚠️ Piège : `/api/v1/catalog/index` redirige (308) vers `/api/v1/catalog/`

Bug réel constaté en production (preview) après le premier import réussi du
catalogue : le fichier `functions/api/v1/catalog/index.ts` sert la racine de
son dossier (`/api/v1/catalog/`), convention standard de Cloudflare Pages
Functions — un fichier nommé `index.ts` n'est **jamais** adressable via un
segment littéral `/index` en fin d'URL, Cloudflare redirige automatiquement
(308) vers le chemin sans ce segment (même logique qu'un serveur statique
qui redirige `/foo/index.html` vers `/foo/`). `CatalogService` appelait au
départ `/catalog/index` : la redirection cassait silencieusement le
chargement (catalogue jamais peuplé côté client, malgré une base bien
remplie et un `GET /api/v1/catalog/version` fonctionnel). Corrigé en faisant
appeler au client le chemin réellement servi, `/catalog/` — **ne jamais**
faire terminer une route Pages Functions par le segment `index`, quel que
soit le nom du fichier qui la sert.

### ⚠️ Piège : ne jamais poser `Content-Encoding` à la main sur une Response Worker

Deuxième bug réel constaté juste après le précédent (même endpoint,
redirection corrigée mais toujours aucune donnée exploitable côté client) :
`functions/api/v1/catalog/index.ts` compressait la réponse à la main
(`Blob(...).stream().pipeThrough(new CompressionStream('gzip'))`) puis
posait `content-encoding: gzip` lui-même. Symptôme côté navigateur :
`fetch('/api/v1/catalog/').then(r => r.json())` échouait avec `SyntaxError:
Unexpected token '�'... is not valid JSON` — le corps recevait bien les
octets gzip bruts, mais `fetch()` ne les décompressait PAS automatiquement.
Contrairement à une compression négociée "normalement" par un vrai
CDN/proxy (où `Accept-Encoding` du client et `Content-Encoding` de la
réponse sont mis en correspondance au niveau protocole), un
`Content-Encoding` défini directement par le script d'un Worker n'est pas
fiablement décompressé côté navigateur. Corrigé en renvoyant le JSON brut
et en laissant l'edge Cloudflare appliquer sa propre compression
automatique (gzip/brotli selon `Accept-Encoding`) — **ne jamais** compresser
manuellement une `Response` de Pages Function/Worker destinée à un
navigateur ; laisser Cloudflare le faire.

**Cause réelle, identifiée le 2026-09-27** (relais de l'overlay, qui a
besoin de poser `Content-Encoding` sur des octets déjà gzip) : avec
`encodeBody: 'automatic'` (le défaut), le runtime Workers compresse LUI-MÊME
tout corps dont la réponse annonce `Content-Encoding: gzip` — un corps déjà
compressé l'était donc deux fois, et le navigateur n'en retirait qu'une
couche. `encodeBody: 'manual'` transmet le corps tel quel. Encore faut-il
que la réponse ne soit pas recopiée en route : `withSecurityHeaders`
(`server/http/host-guard.ts`, middleware `/api/*`) pose désormais ses
en-têtes en place quand c'est possible, une copie perdant l'option. Pour un
JSON, la règle ci-dessus reste la bonne : laisser l'edge compresser.

### Bilan bundle client (lot 3.1, prompt 3.1 — étape 9/9)

Mesuré via `npm run build` (`ng build` production) :

|                                   | Avant (référentiels embarqués) | Après (catalogue distant) |
| --------------------------------- | ------------------------------ | ------------------------- |
| Bundle initial (brut)             | ~4,76 Mo                       | ~472 Ko                   |
| Bundle initial (transfert estimé) | ~466 Ko                        | ~117 Ko                   |

Réduction ≈ 4,29 Mo brut, cohérente avec l'estimation initiale du prompt
3.1 (« 4,25 Mo, 79,6 % du bundle »). Le budget `angular.json` (`type:
initial`) a été resserré en conséquence (4 Mo/8 Mo -> 700 Ko/1,5 Mo) pour
rester une protection utile contre une régression future, plutôt qu'un
seuil devenu 10× trop large.

Vérifié en navigateur (Chromium/playwright-core) : autocomplétion objet et
monstre (latence perçue nulle, recherche dans l'index local), résolution
de recette (async, cascade sur plusieurs niveaux), icônes d'objets et de
monstres, comptage de butin sur des lignes de log simulées, et **rechargement
hors-ligne après une première visite réussie** (catalogue pré-rempli en
IndexedDB + service worker actif : `CatalogService.status()` passe
directement à `ready` sans requête réseau, aucun badge « catalogue
indisponible » affiché).

## En-têtes de sécurité HTTP (`public/_headers`) et CSP

Posés par Cloudflare Pages sur les réponses statiques — pas sur celles des
Pages Functions, qui reçoivent les leurs de `functions/api/_middleware.ts` (voir « Garde-fous de
l'API » ci-dessous ; RGPD art. 32, écart 4.8 de
`docs/analyse-rgpd.md`, 2026-09-19) : `X-Content-Type-Options: nosniff`,
`X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`,
`Permissions-Policy`, `Strict-Transport-Security` (2 ans + `includeSubDomains`
depuis le 2026-09-23, sans `preload` : décision à prendre à part),
`Cross-Origin-Opener-Policy`/`Cross-Origin-Resource-Policy: same-origin`, et une **CSP bloquante** (`Content-Security-Policy`, en
`Report-Only` du 2026-09-19 au 2026-09-20) — inventaire des origines et
justification de chaque directive en commentaire dans le fichier lui-même.

- **`ng serve` n'applique jamais `_headers`.** Pour vérifier en local :
  `npm run build` puis `npx wrangler pages dev dist/wakfu-companion/browser
--port 8790 --compatibility-date 2026-08-07 --compatibility-flags nodejs_compat`
  (le même `wrangler pages dev` que `npm run functions:dev`, pointé sur le
  build au lieu de `public/`), puis lire les en-têtes (`curl -D -`) et écouter
  l'événement `securitypolicyviolation` dans la page (ou la console : les
  violations s'y affichent en « Refused to... »).
- **Validation avant passage en mode bloquant (2026-09-20)** : servir le build
  sur le port 4200 (celui de `PUBLIC_BASE_URL` dans `.dev.vars`, pour que le
  retour OAuth Discord aboutisse en local), ajouter temporairement `report-uri
http://localhost:4299/csp` à la copie `dist/.../_headers` (jamais à
  `public/_headers`) et écouter ce port avec un mini serveur HTTP qui journalise
  chaque POST : contrairement à un écouteur `securitypolicyviolation` posé après
  coup, ça capte aussi les violations de la phase de chargement et des pages de
  retour OAuth. Les messages « [Report Only] Refused… » de la console Chrome
  sont émis par le navigateur lui-même et invisibles à une extension/un outil
  qui ne lit que l'API `console` — ne pas s'y fier pour conclure « aucune
  violation ». Résultat : 0 rapport sur 96 requêtes (accueil avec fichier
  reconnecté, profil, son d'alerte, compte, déconnexion, OAuth Discord complet,
  `/pair`, chat, historique). Google non exercé (pas d'identifiants locaux),
  chemin structurellement identique (navigation complète vers `/api/v1/auth/*`).
- **Deux incompatibilités CSP corrigées à cette occasion**, à ne pas
  réintroduire : (1) le script anti-flash du thème de `src/index.html` était
  inline → déplacé dans `public/theme-init.js` (`script-src 'self'`, pas de
  hash à maintenir : le build réécrit le script inline, un hash calculé sur la
  source ne correspondrait pas) ; (2) l'option `inlineCritical` du CLI Angular
  (activée par défaut avec `optimization: true`) injecte
  `<link ... onload="this.media='all'">`, un gestionnaire d'événement inline
  refusé par `script-src` — désactivée dans `angular.json`
  (`optimization.styles.inlineCritical: false`, incompatibilité documentée par
  Angular). Vérifié en Chrome sur le build : zéro violation (dashboard, page
  d'appairage, pages légales, icônes `vertylo.github.io`, son d'alerte,
  service worker, `/api/v1/auth/me`).
- **Passer en mode bloquant** (`Content-Security-Policy`, même valeur) une
  fois la preview validée en conditions réelles, en particulier le retour
  OAuth Discord/Google (navigation complète, donc hors CSP de la page, mais à
  confirmer) — c'est le seul chemin que ce sandbox ne peut pas exercer.

## Garde-fous de l'API (audit sécurité du 2026-09-23)

Défense contre l'abus de coût (DoS applicatif, volume stocké) et contre les fuites d'erreur. Code
testé : `server/http/{body,api-guards,host-guard}.ts`, `server/history/guards.ts`,
`server/catalog/params.ts`.

- **Middleware `functions/api/_middleware.ts`** (toutes les routes `/api/*`) :
  - **Contrôle d'hôte** (`decideHost`) : chaque déploiement Pages reste joignable indéfiniment à
    son URL immuable `<hash>.wakfu-companion.pages.dev` (et chaque ancienne branche à son alias),
    avec l'API de l'époque branchée sur la même base. Politique par défaut : sur `*.pages.dev`,
    seuls `wakfu-companion.pages.dev`, `claude-dev.wakfu-companion.pages.dev` (alias de la branche
    `claude/dev`) et l'hôte de `PUBLIC_BASE_URL` sont servis, tout autre sous-domaine reçoit un
    404 ; les autres hôtes (`wakfu-companion.com`, IP de réseau local) passent ; la boucle locale
    (`localhost`, `127.x`, `::1`) passe TOUJOURS — le développement n'est jamais bloqué.
    Variables Pages optionnelles : `ALLOWED_HOSTS` (liste séparée par des virgules, ex.
    `wakfu-companion.com,www.wakfu-companion.com`) passe en mode strict (seuls ces hôtes + celui
    de `PUBLIC_BASE_URL` + la boucle locale) ; `HOST_GUARD=off` désactive le contrôle (urgence).
    ⚠ Ne protège que les déploiements qui contiennent ce middleware : **supprimer à la main les
    déploiements antérieurs** (tableau de bord Cloudflare → Pages → `wakfu-companion` →
    Deployments → « Delete deployment ») et les alias de branches obsolètes.
  - **En-têtes de sécurité** sur toutes les réponses des Functions, sans écraser ceux d'une
    route : `nosniff`, HSTS 2 ans + sous-domaines, `X-Frame-Options: DENY`, `Referrer-Policy`,
    CSP `default-src 'none'; frame-ancestors 'none'` (réponses JSON, images, redirections OAuth),
    `Cross-Origin-Resource-Policy: same-origin` (les icônes relayées restent chargeables en `<img>`
    par le site, même origine).
  - Filet : une exception non interceptée devient un 500 JSON générique.
  - Pourquoi sous `functions/api/` et pas à la racine `functions/` : un middleware racine ferait
    passer chaque fichier statique du site par une invocation de Function (`_routes.json` généré
    `/*` au lieu de `/api/*`) — coût en quota d'invocations sans bénéfice, toutes les Functions
    vivant sous `/api/`.
- **Corps de requête bornés en octets** (`readBodyLimited`) : 413 sur `Content-Length` déclaré trop
  grand, puis lecture en flux abandonnée dès la borne franchie — remplace
  `await request.text(); if (raw.length > MAX)` (lecture intégrale d'abord, et `length` compte des
  unités UTF-16). Routes `history/*` et `settings` ; restent à migrer : `auth/native/poll.ts`,
  `auth/native/claim.ts`, `app/token.ts`.
- **Limite de débit par compte** (`enforceUserRateLimit`, même table `auth_rate_limits` et même
  fenêtre de 10 min que les routes d'authentification — obligatoire, voir la doc du fichier) :
  `POST history/*` 600 / 10 min (compartiment `history:write:user:<id>`, les quatre types
  confondus), `GET history/stats` 120 / 10 min, `POST history/imported` 30 / 10 min,
  `PATCH`/`PUT settings` 600 / 10 min. Calibrés
  sur la cadence réelle des clients (file d'historique : debounce 2 s, lots de 50 ; configuration :
  debounce 1,5 s). 429 + `Retry-After` au-delà : la file d'historique le traite comme réessayable
  (délai croissant 15 s → 5 min, aucune perte), la configuration garde ses clés en attente.
- **Quotas d'historique** : 250 000 combats (`MAX_FIGHTS_PER_ACCOUNT`) et, depuis le 2026-09-23
  (#2), 500 000 achats, 500 000 échanges et 500 000 extractions de pacte par compte
  (`MAX_{PURCHASES,TRADES,PACT_EXTRACTIONS}_PER_ACCOUNT`, `checkHistoryQuota`) — 403
  `history_quota_exceeded` au-delà, lot refusé en entier. Un lot ne contenant que des
  événements déjà stockés passe toujours ; le comptage (`LIMIT quota + 1`) n'a lieu que si le
  lot apporte du neuf, et seulement sur ses entrées valides.
- **Volume d'historique en octets** (lot 6 de l'audit du 2026-09-23) : les quotas ci-dessus
  comptent des lignes, qui peuvent chacune peser lourd. Quatre bornes complémentaires :
  - `HISTORY_WRITE_BYTES_RULE` (`server/http/api-guards.ts`) : 8 Mio de corps de requête par
    10 min et par compte, les quatre historiques confondus — 429 réessayable ;
  - `MAX_HISTORY_ENTRY_BYTES` (`server/history/batch.ts`) : une entrée de plus de 64 Kio de JSON
    est ignorée et listée dans `rejected` ;
  - `MAX_HISTORY_BYTES_PER_ACCOUNT` (`server/history/storage.ts`) : 64 Mio par compte, comptés dans
    `account_storage` à l'écriture des seules entrées NOUVELLES (un renvoi ne pèse rien) —
    403 `history_quota_exceeded`. La migration 0037 initialise le compteur à la taille réelle
    (`pg_column_size`) de ce que chaque compte stockait déjà ;
  - coupe-circuit global : au-delà de `HISTORY_STORAGE_CEILING_MB` (variable Pages, 450 par
    défaut pour le plan gratuit de 512 Mo), `pg_database_size` relue au plus une fois par minute
    et par isolate, toute écriture d'historique nouvelle reçoit un 503
    `history_storage_full` réessayable. Comptes, sessions et réglages continuent de fonctionner.
    À relever avec le plan Neon : `MAX_HISTORY_BYTES_PER_ACCOUNT` et `HISTORY_STORAGE_CEILING_MB`.
- **Validation par entrée** des lots d'historique (voir « Historiques serveur ») : une entrée
  invalide est ignorée et listée dans `rejected`, jamais un 400 ni un 500 pour tout le lot.
- **Validation renforcée** (`server/history/parse.ts`) : entiers bornés au type réel de la colonne
  (`PG_INT32_MAX` pour `integer`, `Number.MAX_SAFE_INTEGER` pour `bigint`/`jsonb` — `1e300` passait
  `Number.isInteger`), dates d'événement et curseur `before` dans [2012-01-01, maintenant + 1 j]
  (`stats` : `since` idem, `until` ≤ maintenant + 400 j car la période en cours se termine dans le
  futur), `byElement` ≤ 16 clés sans `__proto__`/`constructor`/`prototype`, `gameServer` en forme
  de code puis vérifié contre `game_servers` et `dungeonId` contre `dungeons` (400 au lieu d'une
  violation de clé étrangère en 500) ; `INSERT` de lignes filles découpés en tranches de ≤ 30 000
  paramètres liés (limite protocole 65 535) ; erreurs d'écriture → 500 JSON générique, détail
  journalisé seulement. Configuration : profondeur JSON ≤ 32, clés de prototype filtrées des
  correctifs, correctif roster ≤ 50 comptes, fusion indexée par `id` ; depuis le 2026-09-23,
  **valeur ≤ 512 Kio par clé APRÈS fusion** (`MAX_SETTING_VALUE_BYTES`, octets UTF-8 du JSON —
  un correctif s'ajoute à la valeur en compte, la borne du corps ne suffisait pas) : 413 pour
  toute la requête, rien n'est écrit (tailles réelles : 1 à 4 Ko, réattributions ≤ ~100 Ko) ;
  `updatedAt` ≤ 64 caractères et ≥ 2012-01-01 (`parseBoundedDate`). Les messages d'erreur ne
  recopient plus jamais une valeur reçue au-delà de 64 caractères (`echoValue`).
- **Référentiel** : `items/{id}`/`monsters/{id}` exigent un entier décimal positif ≤ 2³¹−1 (400
  sinon) ; `catalog/index`, `dungeons`, `monster-families`, `monster-loot` passent de
  `public, max-age=300` à `private, max-age=300` (réservés au site et à l'overlay, un cache
  partagé ne doit pas les resservir) ; relais d'icônes : clé de cache = origine + chemin canonique
  (sans query string), `redirect: 'error'` sur le fetch amont.
- **`fight_type`** : la sous-requête « famille représentative » (`server/history/fight-type.ts`)
  est désormais filtrée par le `scope` du lot — elle triait auparavant `fight_participants` de tous
  les comptes à chaque `POST /history/fights`.
- **Non fait — index trigramme** (`pg_trgm` + GIN `gin_trgm_ops` sur les colonnes de nom) : à
  ajouter par `drizzle-kit generate` (index
  `.using('gin', table.fr.op('gin_trgm_ops'))` dans `schema.ts`) précédé d'une migration
  `--custom` contenant `create extension if not exists pg_trgm;`, hors d'une période où une autre
  migration est en cours d'écriture. Avec ~16 000 objets et ~850 monstres, le balayage séquentiel
  d'un ILIKE échappé et borné reste de l'ordre de la milliseconde : gain faible à ce volume.

## Piège PWA : le service worker interceptait `/api/**`

`navigationUrls` par défaut d'Angular (`/**` sauf les URLs comportant une
extension de fichier dans le dernier segment) traite toute URL de route API
sans extension — `/api/v1/health`, `/api/v1/game-servers` — comme une route
SPA : le service worker sert le shell `index.html` en cache au lieu de
laisser la requête atteindre la Pages Function. Bug réel constaté : une
navigation directe dans le navigateur vers `/api/v1/health` renvoyait le
shell app (assets cassés en 404/mauvais MIME) plutôt que la réponse JSON.
Corrigé en excluant explicitement `/api/**` dans `ngsw-config.json`
(`navigationUrls`). Un `fetch()` JS classique depuis le code applicatif
n'est PAS affecté (seule la navigation top-level du navigateur passe par ce
mécanisme) — le bug ne se voit qu'en testant une route API directement dans
la barre d'adresse, ce qui explique qu'il ne casse rien côté client une fois
l'app codée normalement, mais reste un piège pour tout futur endpoint sans
extension.

## Prix — supprimé

Le suivi de prix d'Hôtel de Vente (lot 4) n'est plus d'actualité : ses tables,
ses endpoints et le dépôt séparé qui l'avait repris ont été supprimés le
2026-09-23. Retrait
motivé par la conformité aux CGU Ankama (voir `docs/analyse-cgu-2026-09-21.md`).

Le dépôt `Oumbra/wakfu-companion-price` (privé) a été supprimé le
2026-09-23 à 23:34:19 (+02:00) : entrée `repo.destroy` du journal de
sécurité du compte GitHub, capturée dans
[`docs/preuves/2026-09-23-suppression-wakfu-companion-price.png`](../docs/preuves/2026-09-23-suppression-wakfu-companion-price.png).

## Authentification (lot 5, prompt 5.1)

Cadre retenu : OAuth uniquement, cookie opaque, mode invité intact. Cette
section documente ce qui a été réellement implémenté et les écarts assumés.

### Ce qui n'existe pas, volontairement

Aucun mot de passe : pas de `password_hash`, pas de réinitialisation, pas de
vérification d'e-mail à écrire. Motivé §7 par la limite de **10 ms de CPU par
requête** du plan gratuit Cloudflare, dans laquelle un hachage de mot de passe
correct ne tient pas — un hachage affaibli pour y tenir serait une sécurité de
façade.

### Organisation du code

| Fichier                                                | Rôle                                                                                                                                             |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `server/auth/store.ts`                                 | **Port** de persistance (interface). C'est lui qui rend la logique testable sans base.                                                           |
| `server/auth/flow.ts`                                  | Toute la logique : validation du `state`, usage unique du code, un fournisseur par compte, sessions, CSRF. Ne connaît ni Postgres ni Cloudflare. |
| `server/auth/db-store.ts`                              | Traduction SQL du port (drizzle/Neon). Aucune décision métier.                                                                                   |
| `server/auth/memory-store.ts`                          | Même port, en mémoire — **tests uniquement**, jamais importé par une route.                                                                      |
| `server/auth/providers.ts`                             | Discord/Google : URLs, scopes, échange de code, normalisation du profil.                                                                         |
| `server/auth/cookies.ts`, `crypto.ts`, `rate-limit.ts` | Cookies, WebCrypto (aucune dépendance npm ajoutée), limitation de débit.                                                                         |
| `functions/api/_auth.ts`                               | Colle runtime : résolution de session, 401, contrôle CSRF, lecture des secrets.                                                                  |

Tests : `npm run test:server` (config `vitest.server.config.ts`, séparée de
`npm test` qui passe par le builder Angular et ne voit que `src/`). Couvrent
les quatre exigences du prompt — `state` invalide, code rejoué, session
révoquée, e-mail déjà pris par un autre fournisseur — plus redirection ouverte, CSRF, rotation,
expiration glissante et limitation de débit.

### Trois écarts par rapport au schéma d'origine

1. **`sessions.id` n'est pas le jeton, mais son SHA-256.** Le jeton opaque
   (256 bits) ne vit que dans le cookie `httpOnly`. Une fuite en lecture de la
   table ne permet donc pas d'usurper une session.
2. **`users.email` en `text` normalisé en minuscules**, pas en `citext` :
   évite un `CREATE EXTENSION` pour un gain nul dès lors que la normalisation
   se fait en un seul endroit (`resolveAccount`, `server/auth/flow.ts`).
3. **Deux tables non prévues au §6** : `oauth_authorizations` (le
   `code_verifier` PKCE ne doit jamais atteindre le navigateur, et
   `consumed_at` rend le `state`/`code` à usage unique) et `auth_rate_limits`
   (limitation de débit en base, faute de Cron Trigger et pour éviter un
   binding KV supplémentaire).

### Un compte = un seul fournisseur (plus de fusion sur e-mail)

Décision du 2026-09-23, qui remplace le rattachement automatique du §7 : un
compte s'ouvre et se rouvre avec **un seul** fournisseur, Discord OU Google.
Si l'e-mail **vérifié** renvoyé par un fournisseur appartient déjà à un compte
ouvert avec l'autre, la connexion est **refusée** (`email_taken`) : le callback
redirige avec `?login=error&reason=email_taken_{fournisseur du compte}`, et
l'application invite à se reconnecter avec ce fournisseur. Aucun second compte
n'est créé à la place (`users.email` est unique). La session éventuellement
ouverte dans le navigateur n'est pas révoquée (le refus intervient avant la
rotation).

Les comptes déjà liés aux deux fournisseurs avant cette décision restent tels
quels : chaque identité connue retrouve son compte (première étape de
`resolveAccount`), rien n'est supprimé.

Corollaire : **un profil sans e-mail vérifié n'est jamais reconnu par son
e-mail** (`providers.ts` normalise un e-mail non vérifié en `null`) — il ouvre
un compte distinct, sans e-mail. Sans cette règle, une adresse non validée
permettrait de bloquer ou de viser le compte d'un tiers. Même limite pour deux
fournisseurs aux e-mails différents : rien ne les relie, ce sont deux comptes.

### CSRF : jeton double-submit dérivé, non stocké

`SameSite=Lax` est la première barrière. La seconde est un jeton double-submit
(`X-CSRF-Token` sur les routes mutatives), **dérivé du jeton de session par
hachage** plutôt que stocké en base : le cookie `wc_csrf` est lisible en JS
par construction, mais un hachage n'est pas inversible. Aucune colonne, aucune
expiration séparée à gérer. Le contrôle ne retombe **jamais** sur le cookie en
l'absence d'en-tête — ce serait exactement ce que la protection empêche (le
cookie voyage seul, l'en-tête non).

### `PUBLIC_BASE_URL` : pourquoi l'origine de la requête ne suffit pas

L'URL de redirection OAuth doit être déclarée à l'identique chez le
fournisseur. Or Cloudflare Pages sert chaque déploiement de preview sous une
URL propre (`<hash>.wakfu-companion.pages.dev`) : déduire l'origine de la
requête ferait échouer l'échange sur ces URLs. `PUBLIC_BASE_URL` fixe donc
l'origine publique stable ; l'origine de la requête n'est qu'un repli pour le
développement local.

### Cookies, environnement, appairage : durcissements du 2026-09-23

- **Cookies** (`server/auth/cookies.ts`) : session et CSRF sous `__Host-wc_session` /
  `__Host-wc_csrf`. Le cookie de `state` OAuth est passé de `__Secure-wc_oauth_state`
  (`Path=/api/v1/auth`) à **`__Host-wc_oauth_state` (`Path=/`)** : un `__Secure-` peut être posé
  par un sous-domaine (`Domain=` parent), un `__Host-` non. `start` le pose, `callback` le lit
  (seul ce nom : **aucun repli** sur `wc_oauth_state` ni `__Secure-wc_oauth_state`, un `state`
  vivant 10 minutes) et efface le courant ainsi que les deux anciens, chacun sous son chemin
  d'origine — un ancien cookie encore présent ne gêne donc rien. Repli de lecture sur l'ancien
  `wc_session` (et émission du `wc_csrf` pour les onglets ouverts avant le déploiement) **borné
  par une date butoir codée en dur** : `LEGACY_SESSION_COOKIE_UNTIL = 2026-10-23T00:00:00Z`
  (déploiement + `SESSION_TTL_MS`) ; au-delà, l'ancien cookie n'est plus lu ni posé, le code de
  transition peut être supprimé. Horloge injectable (`now`) dans `readSessionCookie`,
  `hasCsrfCookie`, `csrfCookies`, `readRequestCredential` — testé des deux côtés de la butoir.
- **Déploiement public** (`server/auth/environment.ts::isPublicDeployment`) : est public tout
  hôte **hors boucle locale** (`localhost`, `*.localhost`, `127.0.0.0/8`, `::1`) déclaré par
  `PUBLIC_BASE_URL` ou servi, **quel que soit le schéma** (seul `https:` comptait). Les replis de
  développement (secrets dérivés de `DATABASE_URL`, jeton d'application sans Turnstile) restent
  donc fermés pour un hôte réel servi en `http:`. Un poste de développement joint par son IP de
  réseau local est désormais traité comme public (il lui faut les vrais secrets) ; `localhost`
  (wrangler + proxy Angular) ne change pas. Même définition de la boucle locale que le contrôle
  d'hôte (`isLoopbackHostname`, partagé).
- **Appairages expirés** (`purgeExpiredPairings`) : effacent aussi la session créée par un
  appairage **réclamé mais jamais sondé** (jeton jamais remis à l'overlay : `session_token`
  présent, `consumed_at` nul) — elle restait 30 jours rattachée au compte et listée dans
  « Mon compte » sans que personne ne détienne son jeton. Passé l'expiration, `/poll` ne peut
  plus la remettre.

### Vérification effectuée / restant à faire

Vérifié dans cette session : `npm run test:server` (tous verts, aucune base ni
réseau requis) et `npx tsc -p tsconfig.server.json --noEmit`.

**Restant à faire** — comme pour le catalogue, seuls un
déploiement et une vraie application OAuth permettent de conclure :

1. appliquer la migration `0004_auth_tables.sql` sur la branche Neon preview ;
2. créer les applications Discord et Google, poser les secrets, déclarer les
   deux redirect URIs ;
3. dérouler un aller-retour réel de connexion sur la preview, vérifier le
   cookie (`httpOnly`, `Secure`, `SameSite=Lax`), `GET /auth/me`, la
   révocation d'une session depuis un autre appareil, et la suppression de
   compte.

## Parcours client (lot 5, prompt 5.2)

| Fichier                                   | Rôle                                                                                                                                                    |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/core/auth/auth.service.ts`       | État de session en signaux, connexion/déconnexion, sessions, suppression de compte, décision de migration.                                              |
| `src/app/features/auth/login-page/`       | Deux boutons (Discord, Google) + erreur explicite au retour d'un échec.                                                                                 |
| `src/app/features/auth/account-sections/` | Blocs du compte sous les boutons de l’onglet Connexion du profil : identité, appareils connectés (révocation), export, suppression, écran de migration. |
| `src/app/core/api/api-client.service.ts`  | `requestJson` (écritures + en-tête CSRF) et le point d'accroche global du `401`.                                                                        |

Trois points valent d'être retenus :

**Le « 401 → mode invité » n'est pas un intercepteur Angular.** L'application
n'utilise pas `HttpClient` : tout passe par `ApiClientService`, où un seul
point d'accroche (`setUnauthorizedHandler`, enregistré par `AuthService`)
couvre donc l'intégralité des appels API. Un 401 est un cas normal, pas une
panne : la session a expiré ou a été révoquée depuis un autre appareil, et
l'application continue sans compte.

**Aucune garde de route.** `login` et `account` sont deux vues de plus dans
`NavigationService` (chargées en `@defer`, donc en lazy chunk), atteintes
uniquement par un clic sur le bouton compte de l'en-tête. Ce bouton est
volontairement visible **même avant qu'un fichier `wakfu.log` soit connecté**
(contrairement au bouton profil) : se connecter ne dépend d'aucun fichier, et
l'écran de configuration est justement là où un joueur arrivant sur un nouvel
appareil voudra récupérer ses données.

**La migration des données ne fusionne jamais.** Après une connexion réussie,
le client compare les données locales et celles du compte, puis pose une
question explicite selon les quatre cas possibles (rien / téléverser /
récupérer / conflit à trancher). Le remplacement est complet dans les deux
sens, et l'écran de conflit rappelle qu'un export fichier reste possible avant
de choisir.

### Politique de confidentialité mise à jour

`privacy.notice.body` (4 locales) affirmait « aucun serveur, aucune base de
données, aucun compte utilisateur » — faux dès ce lot. Réécrite pour couvrir
les deux modes d'utilisation, les données réellement conservées avec un
compte, le cookie de session, le fait que le chat n'est jamais transmis,
l'hébergement (Cloudflare + Neon) et les droits RGPD (export, suppression
réelle).

#### Portée réelle du bouton « Exporter » (droit d'accès)

Précisé le 2026-09-19. Le bouton « Exporter » de la page « Mon compte » appelle
`AppDataExportService.buildExport()`, qui relit **uniquement** les 11 clés de
`USER_DATA_KEYS` (profil, watchlist, réattributions, roster, chat, disposition
du tableau de bord) : c'est un export de **configurations**, pas un export RGPD
complet. Rien côté serveur n'en sort — ni `users` (e-mail vérifié, nom
affiché), ni `userIdentities`, ni `sessions`, ni l'historique
(`fights`/`fightParticipants`/`fightLoot`/`purchases`/`trades`/`tradeItems`/
`pactExtractions`) — et **aucun endpoint d'export n'existe** dans
`functions/api/v1/`.

Le point 6 de `privacy.notice.body` affirmait pourtant, dans les 4 locales, que
ce bouton satisfaisait le droit d'accès (art. 15) et la portabilité (art. 20)
« en un clic ». Écart corrigé côté texte : il décrit maintenant ce que le
bouton télécharge réellement et renvoie à `contact@wakfu-companion.com`, sous
un mois (art. 12.3), pour les données de compte.

Le jour où un endpoint d'export serveur est ajouté (`GET /api/v1/auth/export`,
protégé par la session, renvoyant identité + sessions + historique complet),
fusionner sa réponse dans `exportData()` **et** rétablir la promesse « en un
clic » dans les 4 locales — les deux ensemble, jamais l'un sans l'autre.

#### Relecture complète des textes légaux (2026-09-19)

Les 3 textes (`legal.notice.body`, `privacy.notice.body`, `terms.notice.body`,
4 locales chacun) ont été repassés affirmation par affirmation contre le code.
Corrigé en plus de l'export :

- **Comptage anti-abus par adresse IP.** `server/auth/rate-limit.ts` écrit
  l'IP EN CLAIR dans `auth_rate_limits.bucket` (`auth:callback:ip:{ip}`,
  fenêtre de 10 min, purge opportuniste) sur toutes les routes `/auth/*`. La
  politique n'en disait rien et affirmait même qu'aucune donnée personnelle
  n'était conservée par nous hors journaux d'hébergeur. Désormais décrit aux
  points 1, 1.2 (traitement), 1.3 (intérêt légitime) et 5 (durée).
- **Extractions de pacte.** `pactExtractions`/`pactExtractionItems` sont bien
  alimentées par le SITE (`POST /api/v1/history/pacts`, voir
  `HistorySyncService`), mais l'historique décrit s'arrêtait aux « combats,
  achats et échanges ». Ajoutées aux points 1.2 et 6. **Le point 1.4
  (énumération de ce que l'overlay envoie) ne les mentionne toujours pas** :
  à vérifier dans le dépôt de l'overlay, hors périmètre de ce dépôt-ci.
- **Trois cookies, pas un.** `wc_session`, `wc_csrf` (tous deux
  `SESSION_TTL_MS`) et `wc_oauth_state` (10 min) — la politique n'en décrivait
  qu'un seul.
- **Configuration synchronisée automatiquement**, pas « que vous choisissez
  explicitement de sauvegarder » : une fois connecté, `UserDataService` route
  tout `write` vers le compte sans geste par donnée.
- **Date des CGU** restée au 18 septembre alors que leur §5 changeait.

Vérifié conforme sans changement : hébergement Cloudflare + Neon (GitHub Pages
décommissionné, plus aucune mention), session de 30 jours glissants
(`SESSION_TTL_MS`) et purge des sessions mortes à 30 jours
(`DEAD_SESSION_RETENTION_MS`), suppression de compte immédiate en cascade
(`DELETE /api/v1/auth/account`), icônes du SITE chargées en direct depuis
`vertylo.github.io`/`static.ankama.com` (le relais `/api/v1/icons` ne sert que
l'overlay — depuis le 2026-09-20 le site passe lui aussi par le relais, voir
plus haut), contenu du chat jamais transmis (`SYNCED_SETTING_KEYS` ne porte que
canaux et filtres), historique plafonné en invité (`MAX_FIGHT_HISTORY`) et
illimité en compte.

## Configuration utilisateur synchronisée (lot 6, prompt 6.1)

Objectif du lot : ne plus perdre ses données en vidant son navigateur, et les
retrouver d'un appareil à l'autre — les « deux modes de données utilisateur » :
invité (local seul) et connecté (remonté sur le compte).

### Aucune migration de base

`user_settings` existait déjà (`0005_user_settings.sql`, créée par
anticipation au lot 5) et convient telle quelle : `updated_at` par ligne EST
l'horodatage par clé dont l'arbitrage a besoin. Le lot 6 n'ajoute donc aucun
fichier de migration.

### Trois verbes, deux usages

| Verbe                    | Usage                                                                                                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GET /api/v1/settings`   | Valeurs **et** `updatedAtByKey` (nouveau) — c'est lui qui rend l'arbitrage possible côté client.                                                             |
| `PATCH /api/v1/settings` | Écriture par clé, « dernier écrivain gagne ». Chemin normal de la synchronisation au fil de l'eau.                                                           |
| `PUT /api/v1/settings`   | Remplacement complet, **sans arbitrage** — le « téléverser mes données locales » de l'écran de migration du lot 5, où l'utilisateur a explicitement tranché. |

**Écart assumé par rapport au prompt** (« endpoints GET et PUT (par clé et en
lot) ») : pas de route `/settings/{key}`. Un `PATCH` d'une seule entrée EST
l'écriture par clé, et faire coexister un fichier `settings.ts` et un dossier
`settings/` dans `functions/` est exactement le genre d'ambiguïté de routage
Pages Functions qui a déjà coûté un bug en production sur `/catalog/index`
(voir plus haut). Un verbe distinct est plus sûr qu'un chemin ambigu.

### Arbitrage : où il est décidé, et pourquoi deux fois

`server/settings/merge.ts` (pur, testé sans base — `merge.spec.ts`) tranche à
partir d'un `SELECT` des horodatages courants. L'`INSERT ... ON CONFLICT` porte
en plus un `setWhere (updated_at < excluded.updated_at)` : entre le `SELECT` et
l'écriture, un autre appareil a pu écrire, et sans cette condition SQL une
écriture plus ancienne pourrait écraser une plus récente — précisément ce que
l'arbitrage cherche à empêcher.

Les clés refusées repartent au client **avec la valeur conservée**, qui
s'aligne dessus sans second aller-retour.

### Écritures partielles (`patch`) pour `profile` et `roster`

Ajouté le 2026-09-19 (analyse RGPD de l'overlay, constat C9 — minimisation des
données) : une entrée du `PATCH` peut porter `patch` à la place de `value`
(`{ key, patch, updatedAt }`, exactement l'un des deux). Le serveur fusionne le
correctif dans la valeur en compte et écrit la valeur entière résultante — la
table ne connaît toujours que des valeurs entières, aucune migration. Avant,
un réglage d'alerte fait depuis l'overlay renvoyait le profil entier (pseudo,
avatar, mode d'affichage) que l'overlay ne connaît pas et n'a pas à
transmettre ; idem pour un personnage ajouté à un compte du roster.

`server/settings/patch.ts` (pur, `patch.spec.ts`) fixe la sémantique, propre à
chaque clé — les autres clés (listes plates, booléens) sont refusées en 400,
il n'y a pas de sous-clé qui ait un sens :

| Clé       | Correctif                                                | Fusion                                                                                                                                                                            |
| --------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `profile` | objet de champs, non vide                                | Superficielle : chaque champ cité remplace le sien en bloc (`soundItems` est une liste, remplacée entière), les autres restent.                                                   |
| `roster`  | `{ accounts?: [{ id, ...champs }], removedIds?: [ids] }` | Par `id` : chaque compte cité est fusionné superficiellement dans le compte de même `id` (créé en fin de liste sinon), `removedIds` retire ; comptes et champs non cités intacts. |

Un correctif **ne sait pas supprimer un champ** (`null` est une valeur légitime,
`gameServer`/`avatarIndex`) ni réordonner les comptes : le client envoie alors
la valeur entière, comme avant.

**Garde-fou SQL plus strict que pour un remplacement.** La valeur fusionnée est
calculée en JS à partir de celle lue par le `SELECT` ; le `setWhere` de
l'upsert n'est donc pas `updated_at < excluded.updated_at` mais
`updated_at = <horodatage lu>` (compare-and-set à la milliseconde près, `date_trunc` — un `Date` JS
n'a pas la précision microseconde de `timestamptz` ; `false` si la ligne n'existait
pas à la lecture). Sinon une écriture concurrente d'un autre appareil, même
plus ancienne que la nôtre, serait écrasée par une fusion calculée sans elle.
Une course perdue (`.returning()` vide) est relue et renvoyée comme un rejet
ordinaire, avec la version fraîche. Un upsert par clé fusionnable (deux au
plus), le compare-and-set étant propre à chaque ligne.

La réponse renvoie, pour une fusion appliquée seulement, `applied[].value` : la
valeur entière résultante, que le client ne connaît pas puisqu'il n'a envoyé
qu'un écart.

**Côté client web** (`core/data-access/user-data-patch.util.ts`,
`RemoteUserDataRepository.acked`) : le dépôt distant retient la dernière version
de chaque champ que le serveur détient (reçue au `pull()`, renvoyée par un
rejet, confirmée par un envoi appliqué) et n'envoie que l'écart
(`buildUserDataPatch` : `none` → aucune requête, `patch` → correctif, `full` →
valeur entière quand l'écart n'est pas exprimable). Les deux clés fusionnables
y sont dupliquées (`MERGEABLE_USER_DATA_KEYS`), `src/` n'important jamais
`server/`. L'overlay de bureau (dépôt séparé) reste libre d'adopter le format
ou de continuer à envoyer la valeur entière : les deux formes coexistent.

### Liste blanche de clés

`server/settings/keys.ts` énumère les six clés acceptées, en miroir exact de
`src/app/core/data-access/user-data.keys.ts` côté client. Toute autre clé est
refusée en 400, sur `PATCH` comme sur `PUT` : `user_settings` n'a aucune autre
borne et son contenu est du `jsonb` opaque.

### Horloges clientes : deux garde-fous

L'horodatage vient du client, donc de son horloge. Deux protections, aux deux
bouts :

1. **Serveur** — un `updatedAt` à plus de 24 h dans le futur est refusé
   (`MAX_CLOCK_SKEW_MS`). Sans cette borne, une date lointaine rendrait la clé
   impossible à écraser depuis n'importe quel autre appareil.
2. **Client** — une écriture locale est horodatée au plus tard entre
   « maintenant » et « la version remplacée + 1 ms »
   (`LocalUserDataRepository.write`). Bug réel constaté en vérification
   navigateur : après avoir récupéré une valeur d'un appareil dont l'horloge
   avance, l'appareil local ne pouvait plus rien modifier — ses écritures
   étaient horodatées _avant_ ce qu'elles remplaçaient, donc rejetées.

### Côté client

| Fichier                                           | Rôle                                                                                                 |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `core/data-access/user-data.keys.ts`              | Les six clés + la clé de métadonnées locale. N'importe rien (évite les cycles avec les services).    |
| `core/data-access/user-data.repository.ts`        | L'interface unique du §4 : `read`/`write` **synchrones**, `flush`.                                   |
| `core/data-access/local-user-data.repository.ts`  | Mode invité : `localStorage`, comportement d'avant le lot 6, + horodatage par clé.                   |
| `core/data-access/remote-user-data.repository.ts` | Mode connecté : `pull()` au démarrage, écriture décalée (1,5 s) groupée, réapplication des rejets.   |
| `core/data-access/user-data.service.ts`           | Façade consommée par les services applicatifs + registre d'abonnés aux changements venus d'ailleurs. |

**La lecture reste synchrone, et c'est structurant.** `ProfileService`,
`CharacterRosterService` et `StatsStoreService` lisent leur état dans leur
constructeur pour initialiser des signaux, et la watchlist est réécrite en
plein chemin chaud de parsing. La copie `localStorage` reste donc la source de
vérité immédiate dans les deux modes ; le compte est une **réplication**, pas
un chemin de lecture. Même raisonnement que pour `findWakfuItemEntry`.

**Le seul `if (connecté)` vit dans `AuthService`**, qui déclenche
`activateRemote()` / `deactivateRemote()`. Aucun composant ne connaît l'état de
connexion (exigence du §4).

**Changements venus d'un autre appareil** : `UserDataService.onExternalChange`
laisse `ProfileService`, `CharacterRosterService`, `StatsStoreService`
(watchlist) et le panneau de chat recharger leurs signaux — pas de
`location.reload()`. Deux exceptions volontaires :

- `damageReassignments` n'est **pas** rechargé à chaud : le journal des
  réattributions est rejoué au fil de l'ingestion des combats, le remplacer en
  pleine session appliquerait des corrections à des combats déjà affichés. La
  valeur est bien écrite sur le disque, elle prendra effet au prochain
  démarrage.
- L'écran de migration du lot 5 (`download`) recharge toujours la page : il
  remplace tout d'un coup, y compris ce qui n'est pas rechargeable à chaud.

**La synchronisation n'est jamais lancée tant qu'une décision de migration est
en attente** (`AuthService.handleStartup`) : arbitrer clé par clé pendant qu'on
demande encore à l'utilisateur quelle source garder reviendrait à fusionner en
silence, ce que le prompt 5.2 interdit.

### Gating `isInitialLoad` : rien ne change

La watchlist et ses compteurs restent du **suivi persistant** (principe
d'architecture `isInitialLoad`, `.claude/rules/log-ingestion.md`) : jamais incrémentés pendant
`isInitialLoad`, jamais réinitialisés. Une version venue d'un autre appareil la
remplace intégralement, compteurs compris — c'est la sémantique voulue, sans
rapport avec le gating, qui ne concerne que les incréments issus du fichier de
log. Vérifié en navigateur (voir ci-dessous).

### Bouton « Synchroniser maintenant » : correction d'un bouton mort

Le bouton de la page compte appelait `chooseMigration('upload')`, or
`resolveMigration()` sort immédiatement quand aucune décision de migration
n'est en attente — c'est-à-dire dans la quasi-totalité des cas. Il ne faisait
donc rien depuis le lot 5. Il appelle désormais `AuthService.syncNow()` (envoi
de ce qui est en attente, puis réalignement sur le compte), accompagné d'un
état de synchronisation visible (pastille + libellé + heure de dernière
synchronisation).

### Vérification effectuée / restant à faire

Vérifié dans cette session : `npm test` (89 tests, dont 15 nouveaux sur
`UserDataService`), `npm run test:server` (40 tests, dont 15 sur
`server/settings/merge.ts`), `npm run build`, et **une vérification navigateur
réelle** (Chromium/playwright-core, `ng serve`) avec un faux backend injecté
via `fetch` — les Pages Functions n'existent pas sous `ng serve`. 15/15 points
vérifiés : mode invité sans aucune requête `/settings`, récupération d'une
valeur de compte plus récente (et rechargement des signaux sans F5),
téléversement d'une valeur locale plus récente, trois écritures groupées en un
seul `PATCH` après le délai, compteur de suivi non regonflé par un
rechargement initial, incrément réel bien répliqué, retour propre au mode
invité.

**Restant à faire**, comme pour les lots précédents — seul un déploiement réel
permet de conclure : dérouler la synchronisation entre deux vrais navigateurs
connectés au même compte sur la preview (le round-trip `PATCH`/arbitrage n'a
jamais touché Neon depuis ce sandbox, qui ne peut atteindre ni la base ni
`*.pages.dev`).

## Serveur de jeu (lot 7, prompt 7.1)

Objectif : pouvoir taguer l'historique personnel du lot 8 (combats, achats,
échanges) par serveur de jeu.

### Rien de nouveau côté serveur

Ce lot n'ajoute ni endpoint, ni table, ni migration. `GET /api/v1/game-servers`
(lot 2) fournit déjà la liste, et c'est le seul appel réseau du lot — la liste
n'est **jamais** compilée en dur côté client (les serveurs Wakfu fusionnent et
changent de nom).

### Le log ne dit jamais sur quel serveur on joue

Vérifié sur `assets/logs/tests/fr/purchase_2.log` : aucune trace du serveur. Il
doit donc être **déclaré**. La conception le rattache au **compte du roster**
(`RosterAccount.gameServer`) et non à l'utilisateur : un joueur multi-compte
peut être réparti sur plusieurs serveurs, et c'est la seule façon de le gérer
sans lui demander de basculer un sélecteur à la main.

`GameServerService.activeServer` (`core/services/game-server.service.ts`) tient
en une seule règle, sans repli : le serveur est celui du compte auquel
appartient le **dernier personnage du roster reconnu dans le log**
(`noticeCharacter`, alimenté par `StatsStoreService` sur `fighter-joined`
non-IA et sur les échanges). Tant qu'aucun ne l'a été, `activeServer` vaut
`null` et le badge devient une invite cliquable vers l'onglet Personnages —
non bloquante, tout le reste de l'application fonctionne.

**Pas de « serveur par défaut » global.** Le prompt 7.1 en prévoyait un ; il a
été implémenté puis retiré à la demande de l'utilisateur. Un repli global
n'aurait affiché qu'une valeur plausible mais non vérifiée, alors que tout
l'intérêt de cette déduction est d'être factuelle — et il aurait fini par
taguer l'historique du lot 8 avec une donnée que personne n'a confirmée. Même
raison pour les deux règles suivantes :

- **Aucune valeur inventée.** Un compte sans serveur reste « non renseigné » ;
  deviner « Pandora » parce que c'est le plus peuplé serait une donnée
  fabriquée.
- **Un personnage reconnu dont le compte n'a pas de serveur ne prend pas celui
  d'un autre compte** : rien n'est affiché.

Conséquence côté schéma : `users.default_game_server` (posée au lot 5 « pour
éviter une migration supplémentaire ») **reste inutilisée**. Colonne nullable
sans lecteur, elle ne coûte rien ; à supprimer si le lot 8 confirme qu'elle ne
sert à rien.

### Où vit la donnée

`RosterAccount.gameServer` part avec la clé `roster`, donc **synchronisé avec
le compte** via le lot 6 (écrit après ce prompt, qui disait « tout tient dans
le localStorage via `PersistenceService` ») : ça n'ajoute aucun appel serveur,
la valeur voyage dans une charge utile déjà synchronisée.

La liste des serveurs, elle, est mise en cache dans une clé locale **hors**
`USER_DATA_KEYS` : ce n'est pas une donnée utilisateur mais une copie d'une
table serveur, elle n'a rien à faire dans le compte ni dans l'export de
configurations.

### Hors ligne

Si la liste ne peut être chargée (ni réseau ni cache), un serveur déjà choisi
reste affiché à partir de son seul code (`resolveServer`) : afficher « non
renseigné » alors que l'utilisateur l'a renseigné serait un mensonge. Ce repli
ne sert jamais à _proposer_ un choix — les sélecteurs ne lisent que la liste
réelle.

### État dérivé du fichier, pas du suivi persistant

Le dernier personnage reconnu n'est pas persisté : il se reconstruit à chaque
lecture du log. Le mettre à jour pendant `isInitialLoad` est donc ici le
comportement **correct** (une reconnexion relit tout le fichier et retrouve
naturellement le dernier personnage vu), contrairement aux compteurs de suivi —
principe d'architecture `isInitialLoad` de `.claude/rules/log-ingestion.md`, appliqué dans l'autre sens.

### Où s'affiche le badge

- **Desktop** : dans l'en-tête, à droite du titre (`.game-server-badge-desktop`).
- **Mobile (≤ 640 px)** : masqué de l'en-tête — il n'y a plus la place à côté du
  logo, du titre et du fichier connecté — et affiché **en tête du menu burger**,
  au-dessus de Session recap / Langue / Profil. Présenté comme une ligne
  d'information (pas le fond des `.mobile-menu-item`, réservés aux actions),
  sauf quand rien n'est déductible : la ligne devient alors l'invite cliquable.

### Vérification effectuée

`npm test` (97 tests, dont 8 sur `GameServerService`), `npm run build`, et une
vérification navigateur réelle (Chromium/playwright-core, `ng serve`,
`/game-servers` simulé — les Pages Functions n'existent pas en local) :
l'invite cliquable menant au bon onglet, le sélecteur alimenté par l'API
(serveur inactif exclu), la bascule du badge sur des lignes `[_FL_]` réelles
entre deux comptes, un joueur hors roster sans effet, et la persistance après
rechargement. Rendu vérifié en desktop (1280 px) et mobile (390 px) : badge dans
l'en-tête d'un côté, en tête du burger de l'autre, jamais les deux à la fois,
sans débordement horizontal.

## Historiques serveur (lot 8, prompt 8.1)

Objectif : un historique **illimité** de combats, achats et échanges, rattaché
au compte, **sans doublons**. Aujourd'hui tout vivait en mémoire, plafonné à 30
combats (`MAX_FIGHT_HISTORY`) et perdu au rechargement.

### Le piège central : la clé déterministe

Le principe d'architecture `isInitialLoad` (`.claude/rules/log-ingestion.md`) veut que toute (re)connexion au
fichier de log le relise **depuis le début** et reconstruise l'historique
complet. Sans précaution, chaque reconnexion réenverrait tout et créerait des
doublons **persistés** — qu'un simple F5 ne réparerait pas, contrairement au bug
déjà corrigé en local.

Les identifiants côté client (`nextPurchaseId`, `nextTradeId`) sont des
compteurs de session, remis à zéro à chaque reconstruction : inutilisables comme
clés. D'où :

```
client_key = sha256(uid | type | signature de contenu)
```

couplée à `UNIQUE (user_id, client_key)` et à `INSERT ... ON CONFLICT DO
NOTHING`. Rejouer dix fois le même log n'écrit qu'une ligne.

Deux décisions de composition de la signature méritent d'être retenues (détail
dans `src/app/core/sync/history-event.model.ts`) :

1. **L'heure du log, jamais la date système.** Wakfu n'écrit que
   `HH:MM:SS,mmm` ; `StatsStoreService` y recolle la date du jour de **lecture**.
   Inclure cette date rendrait la clé différente pour le même événement relu le
   lendemain — donc un doublon par jour et par événement, exactement le
   problème que ce lot combat. Limite assumée en contrepartie : deux événements
   réellement distincts, à la même milliseconde de la journée et au contenu
   strictement identique, seraient fusionnés. Invraisemblable en pratique ; le
   risque inverse, lui, serait quotidien.
2. **Aucune valeur révisable dans la signature.** Les dégâts n'entrent pas dans
   celle d'un combat : une réattribution manuelle (`reassignSpell`) les modifie
   après coup, ce qui changerait la clé et créerait une seconde ligne. Ce n'est
   pas pour autant un journal figé : la clé identifie le **combat**, son détail
   se rafraîchit (voir « Ce qui est immuable, ce qui se rafraîchit » plus bas).

### Six écarts par rapport au schéma d'origine

1. **`game_server` sur les trois tables**, pas seulement `purchases` : c'est ce
   pour quoi le lot 7 existe (« taguer l'historique personnel — combats, achats,
   échanges — par serveur »). Toujours nullable : un événement sans serveur
   résolu part quand même, le champ reste vide (prompt 8.1 point 4).
2. **`fight_participants` porte un `instance_index`** dans sa clé primaire. La
   PK `(fight_id, name, side)` d'origine entre en collision dès que deux
   combattants du même camp partagent un nom — courant, et tout un mécanisme
   client y est consacré (`InitiativeSeat`, `countNameInstances`). Sans lui, un
   combat contre trois Bouftous perdrait deux lignes sur trois.
3. **`trade_items` porte un `line_index`** et une vraie clé primaire : c'est ce
   qui permet de réinsérer les lignes filles en `ON CONFLICT DO NOTHING` sans
   les dupliquer (voir ci-dessous).
4. **`fight_participants.spells` (jsonb)** — ventilation des dégâts par sort et
   par élément, absente du §6. Sans elle, un combat archivé se réduisait à des
   totaux : l'essentiel de ce que l'application sait d'un combat était perdu dès
   qu'on quittait la session.
5. **`fight_loot` (table)** — butin du combat, absent du §6, pour la même
   raison.
6. **`fight_participants.xp_gained`** — XP **par personnage**, là où le §6 n'en
   gardait que le total au niveau du combat. Rattachée au participant plutôt
   qu'à une table `fight_xp` : le log nomme le bénéficiaire exactement comme le
   combattant qui a rejoint le combat (`Anonyme-Iop1 : +7 374 187 points d'XP.`),
   c'est donc un attribut du participant — zéro table et zéro requête de plus,
   et `SUM(xp_gained) GROUP BY name` reste immédiat. Un test parcourt tous les
   jeux de test de combat pour vérifier que cette correspondance de noms tient
   (`stats-store.service.spec.ts`) ; `fights.xp_gained` conserve de toute façon
   le total, qui reste exact même si un bénéficiaire n'était pas rattachable.

### Sorts en `jsonb`, butin en table : pourquoi pas la même forme

Ce n'est pas une inconséquence, les deux données n'ont pas le même cycle de vie.

Les **sorts** sont la seule partie de l'historique que l'utilisateur peut
**réviser après l'envoi** : une réattribution déplace une attaque d'une instance
vers une autre. Dans une table `fight_spells`, le sort déplacé s'ajouterait chez
sa nouvelle instance **sans disparaître de l'ancienne** — il faudrait un `DELETE`
préalable, donc une requête de plus et une fenêtre sans détail (pas de
transaction, voir ci-dessous). Un tableau `jsonb` remplacé en bloc à chaque
upsert n'a pas ce problème, et ne coûte aucune requête supplémentaire.

Le **butin**, lui, ne bouge jamais une fois le combat terminé, et c'est
typiquement ce qu'on voudra agréger en SQL plus tard (« combien de Laine de
Bouftou ce mois-ci », « quels combats font tomber tel ingrédient »). Une table
indexée par `item_id` est exactement le bon outil ; un tableau `jsonb` rendrait
ces requêtes pénibles pour rien.

### Ce qui est immuable, ce qui se rafraîchit

`fight_participants` est écrite en `ON CONFLICT DO UPDATE` (camp, dégâts,
classe, statut KO, ventilation par sort, soin, armure, XP) ; les combats
(hors rattachement de donjon, `COALESCE`) et les échanges/extractions restent
immuables, et l'identification des objets (butin, achats, lignes d'échange et
d'extraction) se corrige en `DO UPDATE` sur `item_id`/`item_name` — plus
`quantity` pour le butin depuis le 2026-09-23 (la ligne reflète le dernier
envoi pour sa position `line_index` ; un renvoi identique réécrit les mêmes
valeurs). `GET /history/fights` renvoie le butin trié par `line_index` et
expose `lineIndex` (champ additif) : le client apparie les lignes par position.

**Participants d'un combat déjà connu** (audit du 2026-09-23, #1,
`selectWritableParticipants` dans `ingest.ts`) : seuls les sièges (nom,
instance) déjà présents pour ce combat sont mis à jour ; un nom nouveau n'est
jamais ajouté à un combat existant (renvoyer la même `clientKey` avec 128 noms
neufs faisait grossir un combat sans limite, hors quota). Exception : un combat
connu **sans aucun participant** (écriture interrompue) reçoit tout le lot — le
renvoi répare. Les participants d'un combat sont toujours écrits par une seule
requête (`chunkGroups`), donc jamais à moitié. Usage légitime inchangé : la
`clientKey` d'un combat est dérivée des noms#instance triés de ses participants
(site et overlay), un renvoi porte les mêmes sièges. Clé primaire
`(fight_id, name, instance_index)` depuis la migration **0035** (le camp en est
sorti) : un changement de classification allié/ennemi MET À JOUR la ligne au
lieu d'en insérer une seconde (bug de données : dégâts et XP comptés deux
fois). La migration a dédoublonné l'existant (ligne la plus riche, puis la plus
récente) ; `npm run main:backfill:fight-type` recalcule ensuite `fight_type` des
combats touchés (facultatif, fait de toute façon au prochain renvoi). Toutes
les lectures (`stats`, `fight-type`, `dungeon-run`, `GET /history/fights`,
export) filtrent déjà par `side` et n'ont pas eu à changer ; le script
d'effacement d'un pseudonyme de tiers (`erase-third-party-name.ts`) teste
désormais la collision de renommage sans le camp.

**Doublons créés par l'ancien renvoi depuis l'archive** (bug client corrigé le
2026-09-23 : `fightId` d'affichage négatif dans la signature → `clientKey` neuve,
`fight_log_id` NULL) : `npm run {dev,main}:dedupe:archived-fights -- [--apply]
[--user=<uuid>] [--verbose] [--no-transfer]` (`server/import/dedupe-archived-fights.ts`,
dry-run par défaut). Mêmes compte, début, durée et participants ; seuls les
combats à `fight_log_id` NULL sont effacés, l'original est gardé et reçoit les
participants du doublon le plus récent (dernière correction) — pas le butin,
apparié par position.

Concrètement : après une réattribution manuelle, `StatsStoreService` remet le
combat concerné en file (`applyReassign`). Même clé déterministe, donc pas de
seconde ligne ; seul le détail des participants est réécrit, et la correction
remonte au compte. Si l'entrée est encore dans la file d'envoi au moment de la
correction, c'est la version corrigée qui part (`SyncQueueService.enqueue`
remplace la charge utile d'un identifiant déjà présent au lieu de l'ignorer).

Risque résiduel accepté : une reconstruction partielle du même combat écraserait
un détail complet par un détail incomplet. En pratique un combat n'est envoyé
qu'à sa clôture (ligne de fin présente dans le log), donc avec tout ce que le
fichier contient à son sujet.

### Pourquoi trois requêtes SQL et non deux

Le driver `neon-http` n'offre pas de transaction interactive : un combat et ses
participants ne peuvent pas être écrits « tout ou rien ». La séquence naïve
(insérer les parents en récupérant les `id` des seules lignes nouvelles via
`RETURNING`, puis insérer les filles) laisse, si la seconde requête échoue, un
combat **sans** participants — et un rejeu ne le réparerait jamais, son
`clientKey` étant désormais en conflit.

D'où la séquence retenue (`server/history/ingest.ts`, `ingestFights` — idem pour
les échanges et les pactes) : `INSERT ... ON CONFLICT DO NOTHING` → `SELECT id,
client_key` sur **tout** le lot → `INSERT ... ON CONFLICT DO NOTHING` sur les
filles. Une requête de plus, mais un rejeu répare alors n'importe quel état
intermédiaire — ce qui est précisément la propriété recherchée. C'est aussi ce
qui évite d'avoir à passer à `neon-serverless` (WebSocket), envisagé plus haut
dans ce document pour ce lot.

Toute l'écriture vit dans `server/history/ingest.ts` (une fonction par table
d'historique), **pas dans les handlers** `functions/api/v1/history/*.ts`, qui ne
font plus que authentification + validation + réponse HTTP (depuis le
2026-09-16) : les scripts de `server/import/` peuvent ainsi rejouer ces mêmes
fonctions hors requête HTTP. Un script de rejeu par compte
(`replay-user-history.ts`, un seul usage réel le 16/09 pour un historique
archivé sans butin) a été **retiré le 2026-09-21** : il reposait sur l'envoi
par l'utilisateur de son `wakfu.log` complet au mainteneur — messages de tiers,
identifiants de compte, jeton de session —, un canal de collecte que la
politique de confidentialité ne décrit pas (`docs/analyse-rgpd.md` §9, point 5).
Un historique erroné se corrige désormais par relecture du fichier par le
client corrigé, dans la limite de l'immuabilité de `fights` (`ON CONFLICT DO
NOTHING`) — ou ne se corrige pas.

### Endpoints

- `POST /api/v1/history/{fights,purchases,trades,pacts}` — ingestion par lots
  (`{ entries: [...] }`, 100 max), session + CSRF requis. Réponse :
  `{ accepted, inserted, rejected }` — `inserted: 0` signifie « tout était déjà
  là », c'est le cas normal d'un rejeu ; `rejected: [{ index, clientKey?, error }]`
  (champ **additif**, 2026-09-23) liste les entrées ignorées (voir plus bas).
  Codes : 200 (y compris avec des entrées ignorées), 400 (corps globalement
  malformé seulement), 403 `history_quota_exceeded`, 413 (corps trop gros), 429.
- `GET /api/v1/history/{fights,purchases,trades}?limit=&before=` — lecture
  paginée par **curseur de date** (pas `OFFSET` : un historique s'écrit pendant
  qu'on le feuillette). `nextBefore: null` = fin de l'historique.
- `GET /api/v1/history/stats?since=&until=` — agrégation SQL (`GROUP BY`/`SUM`) sur une période
  (switch Session/Jour/Mois/Année de la carte Récap) : XP par personnage, kamas détaillés (combat,
  ventes HDV, achats, échanges — voir `HDV_KAMAS_SALE_ITEM` ci-dessous), combats gagnés/perdus,
  défis réussis/échoués, butin. `since`/`until` sont des instants ISO **fournis par le client**,
  jamais un paramètre `granularity` interprété côté serveur : le découpage "premier jour du mois
  civil", etc. dépend du fuseau horaire de l'utilisateur, que seul le navigateur connaît (voir
  `core/utils/local-period.util.ts`). Plage plafonnée à 400 jours (`server/history/stats-query.ts`).
  Cinq `SELECT` indépendants lancés en parallèle (pas de transaction requise, voir plus haut) :
  aucune écriture, cette route ne fait qu'agréger ce que les trois routes ci-dessus ont déjà
  ingéré. `purchases.item_name = '__hdv_kamas_sale__'` (constante `HDV_KAMAS_SALE_ITEM`, dupliquée
  en miroir documenté de celle du même nom côté client — `server/` ne dépend jamais de `src/`,
  même principe que `server/settings/keys.ts`) distingue une récupération de kamas à l'Hôtel de
  vente (un gain) d'un achat classique (une dépense) : les deux partagent la même table et le même
  signe de `total_cost`.
- `POST /api/v1/history/imported` — l'overlay confirme avoir récupéré **tout** l'historique en
  ligne du compte (les quatre `GET` parcourus jusqu'au bout, sans erreur) avant de passer en 100 %
  local. Corps ignoré (`{}`), session requise (`Authorization: Bearer <jeton natif>` pour
  l'overlay, exempté de CSRF ; une session de navigateur doit envoyer `X-CSRF-Token`). Codes : 200
  `{"ok":true}`, 401, 403 (CSRF), 429 (30 / 10 min par compte). Pose `users.history_imported`
  (migration 0040), idempotent, jamais remis à false. **Contrat figé** : l'overlay l'appelle tel
  quel. Voir « Comptes qui n'ont pas récupéré leur historique » plus bas.

Validation dans `server/history/parse.ts` (pure, testée sans base —
`parse.spec.ts`), déroulé commun des quatre `POST` dans `server/history/batch.ts`
(`processHistoryBatch`, testé dans `batch.spec.ts`). **Validation par entrée
depuis le 2026-09-23** (régression en production) : une entrée invalide (date
hors [2012-01-01, maintenant + 1 j], nombre hors bornes, caractère NUL,
référence `gameServer`/`dungeonId` inconnue, siège de participant en double...)
est **ignorée** — jamais écrite — et signalée dans `rejected` ; le reste du lot
est écrit et la réponse est un 200. Un doublon de `clientKey` dans un même lot :
la première occurrence est gardée. Seul un corps globalement malformé (pas de
tableau `entries`, plus de 100 entrées) reste un 400, et un dépassement de quota
un 403 sur tout le lot. Jusque-là, un lot contenant une entrée invalide était
refusé **en entier** : un combat restauré par l'overlay avec `startedAt` à
l'epoch (1970) faisait refuser tout son lot, et l'overlay — qui traite tout 4xx
comme un échec et renvoie le même lot indéfiniment — bloquait sa file derrière.
Clients : le site ne lit que le statut, l'overlay que `inserted` (journal) ; le
champ `rejected` n'est lu par aucun d'eux à ce jour.

### Comptes qui n'ont pas récupéré leur historique

Avant l'arrêt du service (période d'import jusqu'en janvier 2027), `users.history_imported`
indique quels comptes ont fini de récupérer leur historique dans l'overlay. Il ne sert **qu'à**
prévenir par e-mail ceux qui ne l'ont pas fait (politique de confidentialité §1.2) ; il part avec
le compte. Liste des comptes à contacter, à lancer sur la base de **production** en lecture seule
(console SQL Neon, ou `psql "$DATABASE_URL"`) :

```sql
SELECT email, display_name, last_seen_at
FROM users
WHERE NOT history_imported
ORDER BY last_seen_at DESC;
```

Un compte sans aucun historique en ligne n'a rien à récupérer : pour ne contacter que ceux qui ont
quelque chose à perdre, ajouter par exemple
`AND EXISTS (SELECT 1 FROM fights f WHERE f.user_id = users.id)`.

### Côté client

| Fichier                                | Rôle                                                                                                    |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `core/sync/history-event.model.ts`     | Types des charges utiles et **signatures de contenu** (synchrones, sans hachage).                       |
| `core/sync/client-key.util.ts`         | `sha256(uid\|type\|signature)` — asynchrone, calculé à l'envoi, jamais dans le chemin chaud de parsing. |
| `core/sync/sync-queue.service.ts`      | File persistante (IndexedDB), envois par lots, rejeu au retour du réseau, jamais bloquante.             |
| `core/sync/history-sync.service.ts`    | Traduit les enregistrements du store en événements ; no-op complet en mode invité.                      |
| `core/sync/history-archive.service.ts` | Lecture paginée de l'archive du compte pour l'affichage.                                                |

Points structurants :

- **`StatsStoreService` appelle la synchronisation inconditionnellement**, y
  compris pendant `isInitialLoad` — et c'est voulu : le gating protège les
  compteurs persistants d'un regonflage, alors qu'ici c'est justement
  l'historique reconstruit qu'il faut pouvoir envoyer (sinon un historique
  retrouvé après un F5 ne partirait jamais). L'idempotence est ce qui rend cet
  envoi systématique sans danger. Aucun `if (connecté)` ne remonte jusqu'au
  store : `SyncQueueService.isActive()` décide, et `AuthService` seul l'active.
- **Le combat est envoyé avant le plafonnement** à `MAX_FIGHT_HISTORY` : cette
  borne limite ce que l'appareil garde affiché, pas ce que le compte archive.
- **Une connexion en cours de session rejoue l'historique déjà en mémoire**
  (`setReplaySource`, appelé par `enable()`) — un rappel explicite plutôt qu'un
  `effect()` sur un signal, pour que le rejeu parte immédiatement et non au
  prochain cycle de détection de changement.
- **Le chat n'est jamais transmis** (prompt 8.1 point 5) : aucune table ne le
  référence, aucun type d'événement ne le couvre.

### Affichage : une bascule, pas une fusion

La section Historique propose « Session / Compte » (visible seulement une fois
connecté). La liste de session vient du fichier de log courant et est plafonnée ;
l'archive du compte contient tout, y compris ce que la session vient d'envoyer.
Fusionner les deux demanderait de reconnaître localement qu'un événement de
session est déjà archivé — ce que seule la clé SHA-256 permet vraiment, au prix
d'un calcul asynchrone par ligne affichée et par rendu. La bascule est plus
honnête (on sait d'où viennent les lignes) et l'archive étant un sur-ensemble,
l'utilisateur n'a rien à recouper.

Un combat archivé porte tout ce que la vue de session en montre : participants,
dégâts, ventilation par sort et par élément, **soin et armure donnés** (avec
leur propre ventilation par sort — colonnes `heal`/`armor`/`heal_spells`/
`armor_spells`, migration `0028`, 2026-09-14 : les trois onglets
Dommage/Armure/Soin sont servis par l'archive comme par la session), butin, et XP
par personnage. Une seule différence subsiste, et elle ne vient pas du schéma :
les kamas ne sont pas rattachés au combat, parce que le log ne les y relie jamais
(voir `KamaGainEntry`, sans `fightId`).

Les deux clients envoient ces colonnes : le web (`HistorySyncService.
buildParticipants`, qui rattache les lignes de `healRows`/`armorRows` au
participant de même instance — jamais un participant de plus, la liste sert de
clé de déduplication) et l'overlay Rust (`build_fight_sync_event`). Un client
plus ancien qui ne les envoie pas reste accepté : `parse.ts` les fait défaut à
`0`/`[]`.

### Vérification effectuée / restant à faire

Vérifié dans cette session :

- `npm test` (106 tests, dont 9 nouveaux : le test de double rejeu exigé par le
  prompt, un rechargement complet de l'application, une relecture **un autre
  jour** (horloge système avancée), le mode invité muet, la connexion en cours
  de session, l'envoi effectif de la ventilation par sort et du butin, l'XP
  nominative dont la somme redonne le total du combat, la correspondance
  bénéficiaire d'XP / participant sur tous les jeux de test, et une
  réattribution qui corrige le combat archivé sans le dupliquer) ;
- `npm run test:server` (74 tests, dont 34 sur `server/history/parse.ts`) ;
- `npm run build` ;
- une **vérification navigateur réelle** (Chromium/playwright-core, `ng serve`,
  backend simulé par interception de `fetch` — les Pages Functions n'existent
  pas sous `ng serve`) : premier envoi (1 combat + 1 achat insérés), reconnexion
  complète du fichier de log (envoi bien effectué, `inserted: 0`, aucun
  doublon), coupure réseau (3 entrées en attente **et** écrites en IndexedDB),
  retour du réseau (file vidée, entrées manquantes arrivées), puis la bascule
  Session/Compte alimentée par les `GET` paginés. Second passage après l'ajout
  du détail : ventilation par sort et par élément (`Frappe=250 {Terre}`,
  `Brûlure=80 {Feu}`) et butin (`Laine de Bouftou ×3`) bien transmis puis relus
  depuis l'archive, et une réattribution manuelle après envoi déplaçant le sort
  d'une instance à l'autre — toujours un seul combat archivé. Troisième passage
  après l'ajout de l'XP nominative : les 4 bénéficiaires d'un combat
  multi-compte réel partent nommés (somme ventilée = total du combat, aucun
  ennemi crédité) et reviennent de l'archive ligne pour ligne identiques à la
  vue de session.

**Restant à faire**, comme pour tous les lots précédents — seul un déploiement
réel permet de conclure : appliquer `0006_history_tables.sql` et
`0007_fight_loot_and_spells.sql`/`0008_participant_xp.sql` sur la branche Neon
preview (automatique via `deploy-preview.yml`), puis dérouler un aller-retour
complet contre la vraie base — ingestion, rejeu du même log (vérifier que
`inserted` retombe à 0), pagination sur plus d'une page, et suppression de compte
(cascade sur les cinq tables).
