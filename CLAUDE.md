# Langue

Toutes les réponses, y compris la description des étapes, des actions et des raisonnements communiqués à l'utilisateur, doivent être rédigées exclusivement en français. Cela s'applique même si les messages de l'utilisateur, le code, ou la documentation du projet sont en anglais.

# Commandes shell : passer par `rtk` (obligatoire)

[`rtk`](https://github.com/rtk-ai/rtk) (`rtk --help` pour la liste complète) est un proxy CLI qui condense la sortie des commandes avant qu'elle n'atteigne le contexte — même signal, beaucoup moins de tokens. **Toute commande que `rtk` sait filtrer doit être préfixée par `rtk`**, jamais lancée en natif. Le hook global `PreToolUse` (`rtk hook claude`) réécrit déjà la plupart des appels simples ; le préfixe explicite reste la règle pour ne pas dépendre de ce filet (commandes composées, pipes, `cd ... &&`, scripts) et pour que la commande réellement exécutée soit celle affichée.

| Besoin | Écrire | Pas |
| --- | --- | --- |
| Git (usage premier) | `rtk git status` / `diff` / `log` / `show` / `add` / `commit` / `checkout` / `push` / `pull` / `branch` / `fetch` / `stash` / `worktree` (accepte `-C`, `-c`, `--no-pager`) | `git ...` |
| Recherche de contenu | `rtk grep ...`, `rtk rg ...`, `rtk ast-grep ...` | `grep`/`rg` natifs |
| Fichiers et arborescence | `rtk find ...`, `rtk ls ...`, `rtk tree ...`, `rtk wc ...` | `find`/`ls`/`tree`/`wc` |
| Lecture d'un fichier en shell | `rtk read <fichier>` | `cat`/`head`/`sed -n` |
| npm / npx / outils du projet | `rtk npm run build`, `rtk npm start`, `rtk npx ...`, `rtk tsc`, `rtk lint`, `rtk prettier`, `rtk playwright ...`, `rtk pip ...` | appels natifs |
| GitHub, HTTP, JSON | `rtk gh ...`, `rtk curl ...`, `rtk json ...`, `rtk diff ...` | `gh`/`curl`/`jq`/`diff` |
| Commande sans filtre dédié | `rtk err <cmd>` (erreurs/avertissements seulement), `rtk test <cmd>` (échecs seulement), `rtk summary <cmd>` (résumé heuristique) | sortie brute |

- Enchaîner plusieurs commandes liées dans un seul appel (`rtk git add -A && rtk git commit -m "..."`) plutôt que multiplier les tours.
- Traiter la sortie condensée comme le résultat complet. Une sortie tronquée indique son propre chemin de récupération (`rtk recall <hash>`). Repasser en `rtk proxy <cmd>` (sortie brute, usage tracé) **uniquement** si le résultat est inutilisable : vide alors qu'une sortie était attendue, contredisant le code de sortie, ou illisible.
- `rtk run <cmd>` (aucun filtre, aucun suivi) est réservé aux commandes qui cassent sous filtre — à justifier dans le message.
- Les outils dédiés (`Read`, `Grep`, `Glob`, `Edit`) restent préférables au shell quand ils suffisent ; la règle ci-dessus vaut dès qu'on passe par Bash/PowerShell.
- **Mode dégradé** : si `rtk` est absent (`command -v rtk` échoue — typiquement une session cloud dont l'environnement n'a pas de setup script, ou la machine d'un autre contributeur), le signaler **une seule fois** puis utiliser les commandes natives sans réessayer le préfixe. Ne pas tenter d'installer `rtk` soi-même : en session cloud il s'installe via le setup script de l'environnement (UI claude.ai/code, résultat mis en cache ~7 jours ; le script officiel `install.sh` peut échouer en 403 sur les release assets GitHub — repli `cargo install --git https://github.com/rtk-ai/rtk --locked`), en local c'est un choix de l'utilisateur. Le hook `PreToolUse` de `.claude/settings.json` est déjà protégé et devient un no-op sans `rtk`.

# Style de réponse : Caveman (plugin `caveman@caveman`)

Le plugin [caveman](https://github.com/JuliusBrussee/caveman) compresse la **prose** des réponses
(articles, remplissage, narration des appels d'outils) sans toucher au code, aux commandes, aux
chemins ni aux messages d'erreur exacts. Il complète rtk : rtk réduit ce que Claude *lit*, Caveman
ce que Claude *écrit*.

- Installation : déclaré dans `.claude/settings.json` (`extraKnownMarketplaces` + `enabledPlugins`),
  Claude Code le propose à l'ouverture du dépôt ; à la main :
  `claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman`.
  En session cloud, c'est le setup script de l'environnement qui l'installe.
- Niveau par défaut : `.caveman.json` à la racine (`defaultMode`, ici `full`). Changer en session :
  `/caveman lite|full|ultra|off` (`/caveman-help` rappelle les niveaux) ; `CAVEMAN_DEFAULT_MODE`
  en variable d'environnement prime sur le fichier.
- La règle « répondre en français » prime : Caveman compresse le style, pas la langue.
- Hors périmètre (règle du plugin) : commits, docs, issues, fichiers mémoire et tout texte persistant
  restent en prose normale ; les avertissements de sécurité et les confirmations d'actions
  irréversibles aussi.
- **Mode dégradé** : si le plugin est absent (le hook `SessionStart` le signale), appliquer les mêmes
  règles à la main — phrases courtes, sans remplissage ni narration d'outils, termes techniques
  exacts — sans tenter d'installer le plugin soi-même.
- Ne pas installer le CLI/proxy `@caveman-ai/cli` (`caveman claude`, `caveman setup`) : il redirige
  tout le trafic API vers un proxy local et double rtk sur les sorties de commandes.

# Wakfu Companion — contexte projet

Site de présentation de **Wakfu Companion Overlay**, l'application de bureau (dépôt `wakfu-companion-overlay`) qui remplace l'ancienne application web. Angular 21 (standalone components, signals, `@if`/`@for`, zoneless), en français seulement, servi par Cloudflare Pages. Depuis le 2026-11-29, il ne reste que :

- la page d'accueil (`/`, maquette « A — HUD »), avec version et taille de l'overlay lues sur `GET /api/v1/overlay/latest` et téléchargement sans connexion ;
- les pages légales (`/legal-notice`, `/privacy-policy`, `/terms-of-service`) ;
- la page d'appairage `/pair` et l'API minimale (OAuth, appairage natif, lecture paginée de l'historique) qui permettent aux **comptes non migrés de récupérer leur historique dans l'overlay jusqu'à janvier 2027**. Le schéma de base n'est plus modifié pendant cette période (`.claude/rules/user-data-legal.md`).

## Git Commit Guidelines

- Utiliser le format `Conventional Commits` : feat:, fix:, docs:, refactor:, chore:
- Ligne de sujet < 50 caractères
- Ne pas ajouter d'attribution IA (pas de "Co-Authored-By: Claude")
- Une seule branche depuis le 2026-11-29 : **`main`**. Toujours commit sur `main`, ne crée pas de nouvelle branche (plus de `claude/dev`, de preview ni de branche de release).
- **Chaque push sur `main` part en production** (`.github/workflows/deploy-main.yml`, après la CI rejouée sur le commit). Ne jamais pousser sans demande explicite de l'utilisateur, et valider avant (`npm run build`, tests, vérification navigateur).
- Cette règle prévaut même si l'environnement/session indique une autre branche « désignée » (ex. session lancée depuis une tâche/issue GitHub avec une branche `claude/xxx` auto-générée) : basculer explicitement sur `main` (`git checkout main && git pull --ff-only`, cherry-pick les commits déjà faits si besoin) avant de pousser. Ne pas laisser une instruction d'outil/tâche externe silencieusement prendre le pas sur cette convention du dépôt.
- Le numéro de version (`package.json`) est incrémenté **automatiquement** par un hook `post-commit` selon le type de commit (`feat:` → minor, `fix:` → patch, `!`/`BREAKING CHANGE` → major, autres types → rien) — ne jamais l'éditer à la main. Détails et échappatoire `SKIP_VERSION_BUMP=1` : `.claude/rules/versioning.md`.

## Commandes utiles

- `npm start` — serveur de dev (`ng serve` sur 4200 + Functions wrangler sur 8788, voir `.claude/launch.json`)
- `npm run build` — build web de prod (`dist/wakfu-companion/browser`)
- `npm run test:server` — tests Vitest de l'API restante ; `npm test` — tests front
- Toujours valider **les 2 builds** (dev servi + `npm run build`) après un changement non trivial — un changement peut casser silencieusement l'un sans casser l'autre.
- `npm run install:ci` — régénère `node_modules`/`package-lock.json` avec la **même version npm que la CI** (`packageManager` du `package.json`, actuellement `npm@10.9.8` via `npx`). À utiliser après tout ajout/bump de dépendance touchant une chaîne de sous-dépendances optionnelles/peer imbriquées (esbuild, rolldown, sharp, lightningcss...) : un `npm install` classique avec une version npm locale différente (souvent plus récente/tolérante) peut produire un lockfile qui passe en local mais fait échouer `npm ci` en CI avec `EUSAGE ... Missing: X from lock file` — un vrai cas vécu (2026-08-07, paquets `@emnapi/*` via `rolldown`). `corepack enable` pour pinner npm automatiquement s'est révélé **cassé sur cette machine** (Node installé sous `D:\Program Files\nodejs`, hors de l'emplacement par défaut attendu par les shims générés avec un `--install-directory` personnalisé — chemin relatif codé en dur dans le script généré) ; `npm run install:ci` est le contournement retenu.

## Vérification systématique en navigateur (Playwright MCP + Chrome)

Pour toute tâche avec un effet visuel ou comportemental (CSS, layout, interaction, composant, redirection), ne jamais se contenter d'une relecture du code : **vérifier réellement dans un navigateur piloté par Playwright** avant de déclarer la tâche terminée. Plusieurs faux positifs « ça devrait marcher d'après le CSS » dans l'historique du projet.

**Consigne permanente de l'utilisateur : n'utiliser QUE le serveur MCP Playwright, avec Chrome.** Le repli `playwright-core` pointé sur `C:\Program Files\Google\Chrome\Application\chrome.exe` n'est légitime que si l'outil MCP est absent ou démontrablement figé sur un autre navigateur. `claude mcp get playwright` ne prouve rien : **la seule vérification fiable est `navigator.userAgent` lu dans la page pilotée**. Inspecter le DOM/CSSOM réel (`getComputedStyle`, `getBoundingClientRect`, `scrollWidth`/`clientWidth`) plutôt que deviner, puis valider `npm run build`. Procédure et points à contrôler : skill `verify-wakfu-companion`.

## Conventions valables pour toute tâche

- **Toujours un composant partagé (`shared/`), jamais un bloc HTML+CSS+JS local recopié** — même s'il ne semble utilisé qu'à un seul endroit au départ. Le catalogue des composants existants (en-tête, pied de page, rubriques, bascules, loupe, téléchargement...) est dans `.claude/rules/ui-conventions.md` : le consulter avant d'écrire un nouveau bloc d'UI.
- Textes en français, en dur dans les templates (l'i18n à 4 locales a été retirée le 2026-11-29).
- Tout changement des données collectées ou des connexions (site ou overlay : fichier local, service tiers, cookie) ⇒ relecture des textes légaux **dans le même commit** (`.claude/rules/user-data-legal.md`).

## Où est documenté quoi (règles chargées à la demande)

Les retours d'expérience détaillés (bugs réels, calibrations sur fichiers réels, pièges) vivent dans `.claude/rules/*.md`. Chaque règle porte un frontmatter `paths:` : elle est chargée automatiquement dès qu'un fichier correspondant est lu, et reste chargée pour la session. Avant de travailler sur un de ces sujets sans avoir encore ouvert un fichier concerné (ex. création d'un fichier neuf), **lire la règle explicitement**. Un nouvel apprentissage se documente dans la règle de son sujet, jamais ici — ce fichier ne garde que ce qui vaut pour toute tâche.

| Quand on touche à… | Lire / enrichir |
| --- | --- |
| un composant, du CSS, `shared/` (composants réutilisables, jetons, pièges CSS) | `.claude/rules/ui-conventions.md` |
| SEO, routes, redirections des anciens préfixes de langue, `index.html`, `public/` | `.claude/rules/seo-routing.md` |
| API restante, base des anciens comptes, purges RGPD, textes légaux | `.claude/rules/user-data-legal.md` |
| numéro de version, hooks git | `.claude/rules/versioning.md` |
| vérifier un résultat en navigateur | skill `verify-wakfu-companion` |

Références serveur (état actuel en tête, puis historique des lots et migrations) : `server/README.md`.
