/**
 * Images servies par le site (`public/assets/`). Noms hachés (8 premiers caractères du SHA-256 du
 * fichier) pour un cache navigateur immuable : régénérer le hachage si le fichier change.
 * Provenance de chaque fichier : `public/assets/SOURCES.md`.
 */

/** Logo violet de l'application. */
export const APP_LOGO = 'assets/ui/logo-purple-9dfa03c6.png';

/** Logos des systèmes pour lesquels l'overlay est publié. */
export const OS_LOGOS = {
  windows: 'assets/ui/os-windows-b0ca3239.png',
  linux: 'assets/ui/os-linux-490667e8.png',
} as const;

/** Captures de la page d'accueil (`public/assets/landing/`). */
export const LANDING_IMAGES = {
  gameOverlay: 'assets/landing/jeu-overlay-7c51e8e1.webp',
  gameOverlay1280: 'assets/landing/jeu-overlay-1280-1f4f23b4.webp',
  gameTracker: 'assets/landing/jeu-suivi-4e588fcf.webp',
  gameRecap: 'assets/landing/jeu-recap-93ddd3cd.webp',
  gameLayout1280: 'assets/landing/jeu-disposition-1280-d87a71e1.webp',
  combatAllies: 'assets/landing/overlay-combat-allies-ede2ed4b.webp',
  combatEnemies: 'assets/landing/overlay-combat-ennemis-622d9c9a.webp',
  combatCollapsed: 'assets/landing/overlay-combat-reduit-b6af185d.webp',
  optionsTracking: 'assets/landing/options-suivi-f579c797.webp',
  optionsCharacters: 'assets/landing/options-personnages-8c1bf04d.webp',
  optionsSettings: 'assets/landing/options-parametres-e2b84963.webp',
  optionsAlerts: 'assets/landing/options-alertes-1217709e.webp',
  optionsChat: 'assets/landing/options-chat-c3736f33.webp',
  chatCard: 'assets/landing/chat-carte-c4e72d89.png',
  historyRecap: 'assets/landing/histo-recap-2c1f68ab.webp',
  historyFights: 'assets/landing/histo-combats-d025c77e.webp',
  historyPurchases: 'assets/landing/histo-achats-7e7deb53.webp',
  historyTrades: 'assets/landing/histo-echanges-89e62023.webp',
  historyPacts: 'assets/landing/histo-pactes-ae6851ea.webp',
} as const;
