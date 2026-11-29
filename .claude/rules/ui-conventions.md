---
paths:
  - "src/app/**/*.component.{ts,html,css}"
  - "src/app/shared/**"
  - "src/styles.css"
---

# ui-conventions

Portée : composants Angular, feuilles de style et dossier `shared/` du site de présentation de
l'overlay. Toute modification visuelle se vérifie en navigateur (skill `verify-wakfu-companion`),
jamais à la lecture du CSS seul.

## Le site depuis le 2026-11-29

L'application web (tableau de bord, profil, historique, i18n, synchronisation) a été retirée au
profit de l'overlay de bureau. Il reste une page d'accueil (`features/landing`), trois pages
légales (`features/legal`) et la page d'appairage `/pair` (`features/native-pair`), en français,
thème sombre unique. La maquette de référence de la page d'accueil est la « maquette A, HUD ».

## Composants partagés (réutiliser, ne pas recréer)

**Toujours un composant partagé, jamais un bloc HTML+CSS+JS local recopié**, même s'il ne semble
utilisé qu'à un seul endroit.

| Composant | Rôle |
| --- | --- |
| `app-site-header`, `app-site-footer` | En-tête (marque, dernière version de l'overlay) et pied de page (liens légaux, mention Ankama, pastille vie privée) de toutes les pages |
| `app-overlay-brand` | Marque « Wakfu Companion Overlay beta », taille via `--brand-size` |
| `app-privacy-commitments` | Pastille « Vie privée : nos engagements » et son panneau |
| `app-feature-section` | Rubrique de la page d'accueil : étiquette, titre bicolore, texte, points forts, visuel projeté ; teinte via `hue` |
| `app-section-rail` | Rail de rubriques fixe (≥ 1240 px), indicateur par IntersectionObserver ; chaque entrée est un lien `#id` qui fait défiler jusqu'à la rubrique |
| `app-layout-compare` | Plusieurs dispositions d'un même écran : la bascule change la capture ; le cadre de chaque panneau (relié par `id`, zone en % de la capture), avec sa pastille numérotée, glisse vers sa nouvelle place ; légende sous la capture |
| `app-settings-pair` | Comparaison onglet par onglet « ce qu'on voit ↔ onglet des options » ; la zone des options concernée est encadrée (`highlight`, couleur `color` de l'onglet) ; empilée sous 760 px |
| `app-image-zoom` | Loupe : capture de contexte avec zone encadrée, puis agrandissement |
| `app-toggle-group` | Choix unique (`aria-pressed`), variantes `joined`, `chips`, `pill` ; l'actif prend la teinte `--hue` de la rubrique |
| `app-copy-command` | Commande de terminal avec bouton Copier |
| `app-overlay-download` | Carte de téléchargement Windows / Linux |
| `app-legal-layout` | Mise en page des pages légales (texte projeté) |
| `app-auth-provider-buttons`, `app-code-input` | Connexion Discord/Google et saisie du code d'appairage (`/pair`) |

- Pastilles numérotées sur une capture et leur légende : classes globales `.hud-pin` / `.hud-legend`
  (`src/styles.css`, couleur via `--c`). Numéros et couleurs des panneaux identiques partout :
  1 Récap `--leaf`, 2 Objets suivis `--gold`, 3 Compteur de dégâts `--cyan`, 4 Sorts `--violet`.
- Jetons de couleur et polices dans `src/styles.css` (`--void`, `--cyan`, `--hue`…). Chaque
  rubrique pose sa teinte dans `--hue`, héritée par ses enfants.
- Version et tailles de l'overlay : `OverlayReleaseService` (`GET /api/v1/overlay/latest`), jamais
  en dur. Logos et captures : `core/data/site-assets.data.ts`, fichiers hachés dans
  `public/assets/` (provenance dans `public/assets/SOURCES.md`).
- Polices auto-hébergées (`public/assets/fonts/`) : la CSP (`public/_headers`) n'autorise aucune
  origine externe.

## Pièges CSS rencontrés

- **`display` d'une règle de classe écrase `[hidden]`** : un panneau en `display: flex` reste
  visible malgré l'attribut `hidden`. `styles.css` force `[hidden] { display: none !important; }`.
- **Images déformées** : avec des attributs `width`/`height` et un `max-width`, la hauteur doit
  rester `auto` (`img { height: auto }` global) ; les attributs ne donnent que le ratio.
- **Un conteneur `overflow-x: auto` rogne aussi verticalement** : dès qu'un axe vaut
  `auto`/`hidden`/`scroll`, l'autre ne peut plus valoir `visible`.
- **Teinte d'une rubrique écrasée** : `.rub-full` pose `--hue` ; une classe de rubrique déclarée
  plus haut dans la feuille (même spécificité) perd. Écrire `.rub-full.ma-rubrique { --hue: … }`.
- **`position: fixed` sous un ancêtre `transform`** se positionne par rapport à cet ancêtre, pas
  au viewport.
