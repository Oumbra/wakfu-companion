# Wakfu Companion

Site de présentation de **Wakfu Companion Overlay**, l'application de bureau gratuite (Windows,
Linux) qui affiche par-dessus le MMORPG [Wakfu](https://www.wakfu.com/) le compteur de dégâts, le
suivi du butin, les alertes du chat, le récap de session et l'historique, à partir du fichier
`wakfu.log` lu sur l'ordinateur du joueur. Le code de l'overlay vit dans le dépôt
[`wakfu-companion-overlay`](https://github.com/Oumbra/wakfu-companion-overlay).

L'ancienne application web (lecture du log dans le navigateur, comptes synchronisés) a été retirée
le 2026-11-29. Ce dépôt contient désormais :

- la **page d'accueil** de l'overlay, avec la dernière version publiée et le téléchargement sans
  connexion ;
- les **pages légales** (mentions légales, politique de confidentialité, conditions
  d'utilisation) ;
- la page **`/pair`** et une API minimale qui permettent aux anciens comptes de récupérer leur
  historique dans l'overlay, **jusqu'à janvier 2027**.

Angular 21 (composants standalone, signals, zoneless), Cloudflare Pages et Pages Functions,
PostgreSQL (Neon) pour les anciens comptes.

## Développement

```
npm install
npm start            # ng serve (http://localhost:4200) + Functions locales (wrangler, 8788)
```

## Build

```
npm run build        # dist/wakfu-companion/browser
```

Déploiement par les workflows de `.github/workflows/`.

## Tests

```
npm test             # tests front
npm run test:server  # tests de l'API (Vitest)
```

## Serveur / API

Voir [`server/README.md`](server/README.md) : état actuel de l'API en tête, puis l'historique de
l'architecture, des endpoints et des migrations.
