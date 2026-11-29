# Provenance des assets servis par le site

Inventaire de ce que `public/assets/` distribue depuis nos serveurs, avec l'origine de chaque
fichier et la transformation appliquée — tenu à jour à chaque ajout ou remplacement d'asset
(`docs/analyse-cgu-2026-09-21.md`, recommandation 7). Les dates sont celles du premier commit qui a
ajouté le fichier (`git log --diff-filter=A`) ; un nom hashé change quand le contenu change, la
ligne reste.

Tout ce qui vient du jeu (illustrations, icônes, interface) reste la propriété d'Ankama et est
retiré sur simple demande de sa part (mentions légales). Rien ici n'est monétisé.

Le 2026-11-29, le site a été réduit à la page d'accueil de l'overlay : icônes de classe, planche
d'avatars, en-têtes d'interface, captures du pas-à-pas, sprite d'icônes et sons ont été retirés.

## Captures du jeu avec l'overlay (`landing/`)

| Fichiers | Origine | Transformation | Ajouté le |
| --- | --- | --- | --- |
| `landing/jeu-*.webp`, `landing/overlay-combat-*.webp`, `landing/options-*.webp`, `landing/chat-carte-*.png`, `landing/histo-*.webp` | captures d'écran du jeu avec Wakfu Companion Overlay ouvert, fournies par le mainteneur (interface du jeu © Ankama) | redimensionnées et converties en WebP ; une notification Windows effacée sur `histo-achats` | 2026-11-29 |
| `landing/overlay-combat-reduit-*.webp` | capture de référence du panneau de combat replié, produite par le testkit du dépôt `wakfu-companion-overlay` (rendu de l'overlay, portraits du jeu © Ankama) | recadrée et convertie en WebP | 2026-11-29 |

## Logos (`ui/`)

| Fichiers | Origine | Transformation | Ajouté le |
| --- | --- | --- | --- |
| `ui/logo-purple-*.png` (logo de l'application) | pictogramme de l'encyclopédie du site officiel, `static.ankama.com/wakfu/ng/modules/icons/sprite_encyclopedia.png` | détouré du sprite, recoloré (violet) | 2026-08-06 |
| `ui/os-windows-*.png` | dessiné pour ce projet d'après le logo Windows (quatre carreaux `#0078d4`, marque de Microsoft utilisée pour désigner le système), PNG transparent 128 px | — | 2026-09-27 |
| `ui/os-linux-*.png` (Tux) | [Tux.svg](https://commons.wikimedia.org/wiki/File:Tux.svg) (Wikimedia Commons) de Larry Ewing (lewing@isc.tamu.edu) et The GIMP, libre d'usage avec cette mention | rendu en PNG transparent 108 × 128 px | 2026-09-27 |

## Polices (`fonts/`)

| Fichiers | Origine | Licence | Ajouté le |
| --- | --- | --- | --- |
| `fonts/chakra-petch-{600,700}-*.woff2` | [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch) (Cadson Demak), Google Fonts | SIL Open Font License 1.1 | 2026-11-29 |
| `fonts/ubuntu-{400,400i,500,700}-*.woff2` | [Ubuntu](https://fonts.google.com/specimen/Ubuntu) (Dalton Maag), Google Fonts | Ubuntu Font Licence 1.0 | 2026-11-29 |
| `fonts/jetbrains-mono-*.woff2` (police variable 400–600) | [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (JetBrains), Google Fonts | SIL Open Font License 1.1 | 2026-11-29 |

Les polices sont les fichiers WOFF2 du sous-ensemble latin servis par Google Fonts, copiés tels
quels et renommés : le site les sert lui-même (aucune requête vers Google).
