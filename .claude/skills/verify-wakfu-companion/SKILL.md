---
name: verify-wakfu-companion
description: Vérifier un changement du site Wakfu Companion (page d'accueil de l'overlay, pages légales, page d'appairage /pair) dans un vrai Chrome piloté par Playwright — inspection DOM/CSSOM réelle, mesures de débordement, captures. À utiliser AVANT de déclarer terminée toute tâche à effet visuel ou comportemental (CSS, layout, interaction, composant, redirection) — jamais se contenter d'une relecture du code.
---

# Vérifier un changement du site via le navigateur

Depuis le 2026-11-29, le site se limite à la page d'accueil de l'overlay (`/`), aux trois pages
légales et à `/pair`. La confiance « ça devrait marcher d'après le CSS » a produit plusieurs faux
positifs dans l'historique du projet : inspecter le DOM/CSSOM réel (`getComputedStyle`,
`getBoundingClientRect`, `elementFromPoint`, `scrollWidth`/`clientWidth`) plutôt que deviner.

Écrire les scripts de vérification dans le dossier scratchpad de la session (jamais dans le dépôt).

## Démarrer

1. `npm start` (ou vérifier que le port 4200 répond) : `ng serve` sur 4200 et les Functions
   (wrangler) sur 8788, proxifiées sous `/api`. Sans les Functions, la version de l'overlay reste
   vide (`GET /api/v1/overlay/latest`).
2. Naviguer sur `http://localhost:4200/`.

## Navigateur : Playwright MCP avec Chrome uniquement

**Consigne permanente de l'utilisateur : n'utiliser QUE le serveur MCP Playwright, avec Chrome**
(en local : `--browser chrome --extension`, config dans `~/.claude.json` seulement, jamais dans un
`.mcp.json` versionné).

`claude mcp get playwright` ne prouve rien sur le navigateur réellement piloté : le choix est figé
au démarrage du processus MCP. **Seule vérification fiable : lire `navigator.userAgent` dans la
page pilotée**, avant toute conclusion.

Repli légitime seulement si l'outil MCP est absent ou figé sur un autre navigateur : `playwright-core`
(installé dans le scratchpad par `npm install playwright-core`) pointé sur le Chrome installé.

```js
const { chromium } = require('playwright-core');
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
});
```

## Points à contrôler

- **Page d'accueil** : version et taille de l'overlay affichées (dynamiques), polices chargées
  (`document.fonts.check('700 16px "Chakra Petch"')`), aucun débordement horizontal
  (`document.documentElement.scrollWidth <= innerWidth`) en bureau et à 390 px, rail de rubriques
  actif au défilement (≥ 1240 px), bascules (`aria-pressed`), bouton Copier, panneau vie privée,
  ancre `#telecharger`.
- **Pages légales** : liens du pied de page, retour en haut de page (`scrollY === 0`).
- **Redirections** : `/fr`, `/en/privacy-policy`, `/pt/...` et toute URL inconnue.
- **`/pair`** : attendre `load`, pas `networkidle`. En invité, `GET /api/v1/auth/me` répond 401
  (attendu) et la page affiche les boutons Discord/Google.
- Ouvrir la console : aucune erreur hors ce 401, aucune violation de CSP.

## Avant de conclure

Valider `npm run build` après le test navigateur, et supprimer tout fichier de test copié dans
`public/`.
