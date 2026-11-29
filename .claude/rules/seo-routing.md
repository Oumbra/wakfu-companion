---
paths:
  - "src/index.html"
  - "src/app/app.routes.ts"
  - "public/robots.txt"
  - "public/sitemap.xml"
  - "public/llms.txt"
  - "public/_redirects"
---

# seo-routing

Portée : référencement (moteurs classiques et assistants IA), routes du site, `<head>` statique
de `index.html` et fichiers `public/` lus par les robots.

## Routes

- `/` page d'accueil ; `/legal-notice`, `/privacy-policy`, `/terms-of-service` (adresses citées
  par l'overlay, à ne pas renommer) ; `/pair` (ouverte par l'overlay, `?code=` retiré de l'URL).
- Site en français seulement depuis le 2026-11-29 : les anciennes URL préfixées (`/fr`, `/en`,
  `/es`, `/pt` et leurs sous-chemins) redirigent vers l'adresse sans préfixe (pages légales) ou
  vers l'accueil ; toute autre URL inconnue redirige vers l'accueil.
- Cloudflare Pages sert `index.html` pour toute URL de page (`public/_redirects`) ; les Functions
  (`functions/api/`) passent avant.

## Référencement

- **Domaine canonique en dur** (`https://wakfu-companion.com`) dans `src/index.html`,
  `public/robots.txt`, `public/sitemap.xml` et `public/llms.txt` : à mettre à jour ensemble si le
  domaine change. Identique sur les previews, pour qu'elles ne soient pas indexées comme doublons.
- Le `<head>` statique (description, Open Graph, JSON-LD `SoftwareApplication`, `<noscript>`) est
  tout ce que voient les robots qui n'exécutent pas JavaScript. Les titres par page viennent de
  `title` dans `app.routes.ts`.
- Seule la page d'accueil figure au sitemap ; `/api/` et `/pair` sont exclus par `robots.txt`.
