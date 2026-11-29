import { afterNextRender, Component, computed, inject, signal } from '@angular/core';
import { APP_LOGO, LANDING_IMAGES as IMG } from '../../core/data/site-assets.data';
import { OverlayReleaseService } from '../../core/services/overlay-release.service';
import {
  FeatureSectionComponent,
  type FeatureSpec,
} from '../../shared/feature-section/feature-section.component';
import { ImageZoomComponent } from '../../shared/image-zoom/image-zoom.component';
import {
  LayoutCompareComponent,
  type LayoutShot,
} from '../../shared/layout-compare/layout-compare.component';
import { OverlayDownloadComponent } from '../../shared/overlay-download/overlay-download.component';
import {
  SectionRailComponent,
  type RailItem,
} from '../../shared/section-rail/section-rail.component';
import {
  SettingsPairComponent,
  type SettingsPairTab,
} from '../../shared/settings-pair/settings-pair.component';
import { SiteFooterComponent } from '../../shared/site-footer/site-footer.component';
import { SiteHeaderComponent } from '../../shared/site-header/site-header.component';
import {
  ToggleGroupComponent,
  type ToggleOption,
} from '../../shared/toggle-group/toggle-group.component';

/** Capture affichée pour un onglet d'une bascule d'images. */
interface ShotTab extends ToggleOption {
  src: string;
  alt: string;
  /** Texte affiché sous les onglets (historique). */
  text?: string;
}

const RAIL: readonly RailItem[] = [
  { id: 'combat', label: 'Combat', color: 'var(--cyan)' },
  { id: 'suivi', label: 'Butin', color: 'var(--gold)' },
  { id: 'alertes', label: 'Alertes', color: 'var(--ember)' },
  { id: 'recap', label: 'Récap', color: 'var(--leaf)' },
  { id: 'historique', label: 'Historique', color: 'var(--violet)' },
  { id: 'personnalisation', label: 'Personnalisation', color: 'var(--rose)' },
  { id: 'quotidien', label: 'Au quotidien', color: 'var(--sky)' },
  { id: 'telecharger', label: 'Télécharger', color: 'var(--cyan)' },
];

const COMBAT_SPECS: readonly FeatureSpec[] = [
  { title: 'Dégâts, soins, armure', text: "Trois vues, un clic pour passer de l'une à l'autre." },
  {
    title: 'Alliés et ennemis',
    text: 'Basculez sur le camp adverse pour voir qui fait le plus mal.',
  },
  {
    title: 'Les sorts de chaque joueur',
    text: "Les sorts lancés s'affichent sous la barre du joueur actif.",
  },
  {
    title: "Réduit d'une flèche",
    text: "Replié, il ne garde que l'ordre de jeu et le total : le champ de bataille reste dégagé.",
  },
];

const LOOT_SPECS: readonly FeatureSpec[] = [
  {
    title: 'Objectif atteint, et vous le voyez',
    text: "La tuile s'illumine et une carte « Compteur épuisé ! » apparaît.",
  },
  { title: 'Groupes de suivi', text: 'Un groupe par activité : métier, donjon, quête.' },
  {
    title: 'Édition à la volée',
    text: "Corrigez un compteur ou changez l'objectif sans ouvrir les options.",
  },
];

const ALERT_SPECS: readonly FeatureSpec[] = [
  {
    title: 'Alerte de drop',
    text: "Un son au ramassage d'un objet surveillé. Cliquez une tuile pour couper ou rétablir son alerte.",
  },
  {
    title: 'Veille du chat',
    text: 'Un mot ou une expression, sur un canal précis ou sur tous. « gelano » passe en Commerce ? Vous le lisez sans ouvrir le chat.',
  },
];

const ALERT_TABS: readonly ShotTab[] = [
  {
    id: 'drop',
    label: 'Drop',
    src: IMG.optionsAlerts,
    alt: 'Onglet Alertes des options : surveillance du drop activée, dix objets surveillés (gemmes et parchemins).',
  },
  {
    id: 'chat',
    label: 'Chat',
    src: IMG.optionsChat,
    alt: 'Onglet Chat des options : recherche du mot « gelano » sur le canal Commerce.',
  },
];

/** Tout ce qui s'active ou se coupe dans les options, module par module. */
const MODULES: readonly { label: string; detail: string }[] = [
  { label: 'Combat', detail: 'Panneau de dégâts' },
  { label: 'Suivi des sorts', detail: 'Sous la barre du joueur' },
  { label: 'Récap', detail: 'Durée, combats, challenges' },
  { label: 'Suivi', detail: 'Bandeau des objets' },
  { label: 'Alertes de drop', detail: 'Son et carte' },
  { label: 'Veille du chat', detail: 'Mots guettés' },
  { label: 'Tour de jeu', detail: "Notification d'un autre compte" },
  { label: 'Sons', detail: 'Coupés ou au volume choisi' },
];

/** Les trois panneaux déplaçables, avec les numéros et couleurs de la légende du haut de page. */
const PANELS = {
  recap: {
    id: 'recap',
    n: 1,
    color: 'var(--leaf)',
    label: 'Récap de session',
    detail: 'Kamas, XP, combats, challenges et durée.',
  },
  suivi: {
    id: 'suivi',
    n: 2,
    color: 'var(--gold)',
    label: 'Objets suivis',
    detail: 'Comptés à chaque ramassage.',
  },
  combat: {
    id: 'combat',
    n: 3,
    color: 'var(--cyan)',
    label: 'Compteur de dégâts',
    detail: 'Alliés ou ennemis, avec les sorts du joueur.',
  },
} as const;

const LAYOUTS: readonly LayoutShot[] = [
  {
    id: 'base',
    label: 'De base',
    src: IMG.gameLayoutBase1280,
    alt: "Wakfu avec l'overlay à sa place de départ : récap en haut à gauche, objets suivis en haut au centre, compteur de dégâts sur le bord gauche.",
    width: 1280,
    height: 696,
    boxes: [
      { ...PANELS.recap, x: 0.2, y: 5.4, width: 8.4, height: 7.2 },
      { ...PANELS.suivi, x: 43.8, y: 1.8, width: 15, height: 5.2 },
      { ...PANELS.combat, x: 0, y: 34.2, width: 11, height: 29 },
    ],
    caption: "À l'installation : chaque panneau à sa place de départ.",
  },
  {
    id: 'deplace',
    label: 'Mode déplacé',
    src: IMG.gameLayoutMoved1280,
    alt: "Wakfu avec l'overlay réorganisé : objets suivis en colonne sur le bord gauche, compteur de dégâts sur le bord droit, récap en bas à droite.",
    width: 1280,
    height: 696,
    boxes: [
      { ...PANELS.recap, x: 75.2, y: 92.6, width: 8.4, height: 7.2 },
      { ...PANELS.suivi, x: 0, y: 7.8, width: 2.9, height: 31 },
      { ...PANELS.combat, x: 88.6, y: 10.2, width: 11.4, height: 29.5 },
    ],
    caption:
      'Les mêmes panneaux déplacés : suivi en colonne, combat à droite, récap près de la barre de sorts.',
  },
];

const SETTINGS_TABS: readonly SettingsPairTab[] = [
  {
    id: 'recap',
    color: 'var(--leaf)',
    label: 'Récap',
    text: "Le récap s'active d'une case, puis ligne par ligne : durée, combats, challenges. Une courte pause, dont vous fixez la durée, ne remet pas la session à zéro.",
    resultLabel: 'En jeu',
    result: {
      src: IMG.gameRecap,
      alt: 'Récap en jeu : kamas, expérience, combats, challenges et durée de la session.',
      width: 333,
      height: 162,
    },
    setting: {
      src: IMG.optionsSettings,
      alt: 'Onglet Paramètres des options : section Recap, avec la durée, les combats, les challenges et la reprise après une pause.',
      width: 760,
      height: 813,
      highlight: { x: 3, y: 16.5, width: 93.5, height: 25 },
    },
  },
  {
    id: 'combat',
    color: 'var(--cyan)',
    label: 'Combat',
    text: "Détail des combats et suivi des sorts, panneau visible hors combat, à gauche ou à droite de la fenêtre de jeu, notification quand c'est au tour d'un de vos personnages et son volume.",
    resultLabel: 'En jeu',
    result: {
      src: IMG.combatAllies,
      alt: 'Panneau de combat en jeu : Oumbra, Sagitta Lucis et Magister Thesaurorum, 56 908 dégâts au total.',
      width: 420,
      height: 524,
    },
    setting: {
      src: IMG.optionsSettings,
      alt: 'Onglet Paramètres des options : sections Recap, Combat et Suivi, cases à cocher et curseurs de volume.',
      width: 760,
      height: 813,
      highlight: { x: 3, y: 42.5, width: 93.5, height: 28.5 },
    },
  },
  {
    id: 'suivi',
    color: 'var(--gold)',
    label: 'Suivi',
    text: 'Un groupe par activité, un compteur incrémental, en décompte ou vers un objectif. Les objets se cherchent par leur nom et rejoignent le bandeau.',
    resultLabel: 'En jeu',
    result: {
      src: IMG.gameTracker,
      alt: 'Bandeau de suivi en jeu : cinq objets et leur compteur.',
      width: 470,
      height: 82,
    },
    setting: {
      src: IMG.optionsTracking,
      alt: 'Onglet Suivi des options : groupe « Dj Trool », compteur incrémental, cinq éléments suivis.',
      width: 759,
      height: 811,
      highlight: { x: 3.5, y: 32.5, width: 91.5, height: 33.5 },
    },
  },
  {
    id: 'personnages',
    label: 'Personnages',
    text: "Déclarez vos comptes, leur serveur et leurs personnages : l'overlay les reconnaît en combat, les distingue des autres joueurs et rattache chaque gain au bon compte.",
    resultLabel: "Dans l'historique",
    result: {
      src: IMG.historyRecap,
      alt: "Récap de l'historique : expérience et gains rattachés à chaque personnage.",
      width: 1280,
      height: 1440,
    },
    setting: {
      src: IMG.optionsCharacters,
      alt: 'Onglet Personnages des options : compte Principal sur le serveur Pandora, une vingtaine de personnages déclarés.',
      width: 761,
      height: 813,
      highlight: { x: 3.5, y: 27, width: 92, height: 63 },
    },
  },
  {
    id: 'raccourcis',
    label: 'Raccourcis',
    text: "Mode interactif, historique, ajout au suivi, bascule Alliés / Ennemis : chaque action a sa combinaison, modifiable d'un clic. Les raccourcis marchent même quand le jeu a le focus.",
    setting: {
      src: IMG.optionsShortcuts,
      alt: 'Onglet Raccourcis des options : combinaisons Ctrl+Shift pour l’overlay, le suivi et le combat, avec recherche et réinitialisation.',
      width: 758,
      height: 812,
      highlight: { x: 4.5, y: 39, width: 90.5, height: 52 },
    },
  },
];

const HISTORY_TABS: readonly ShotTab[] = [
  {
    id: 'recap',
    label: 'Récap',
    src: IMG.historyRecap,
    alt: 'Fenêtre Historique, onglet Récap : la journée de Draco Flammans, +358 462 XP, 3 combats gagnés, 4 challenges réussis et 16 objets de butin.',
    text: 'Votre journée, votre mois ou votre année : expérience par personnage, kamas, combats, challenges et tout le butin ramassé.',
  },
  {
    id: 'combats',
    label: 'Combats',
    src: IMG.historyFights,
    alt: 'Fenêtre Historique, onglet Combats : combats du jour regroupés par donjon, Pâturages des Bouftous et La Skouale Sèche.',
    text: 'Chaque combat, sa durée et son issue, regroupés par donjon. Recherche par ennemi, allié ou objet.',
  },
  {
    id: 'achats',
    label: 'Achats',
    src: IMG.historyPurchases,
    alt: "Fenêtre Historique, onglet Achats : ventes à l'Hôtel de Vente et achats jour par jour, avec le montant en kamas.",
    text: "Achats et ventes à l'Hôtel de Vente, jour par jour. Recherche par objet ou par date.",
  },
  {
    id: 'echanges',
    label: 'Échanges',
    src: IMG.historyTrades,
    alt: 'Fenêtre Historique, onglet Échanges : objets et kamas cédés ou acquis, échange par échange.',
    text: 'Ce que vous avez donné et reçu, en objets et en kamas, personnage par personnage.',
  },
  {
    id: 'pactes',
    label: 'Pactes',
    src: IMG.historyPacts,
    alt: "Fenêtre Historique, onglet Pactes : recherche par objet ou par date, aucune extraction enregistrée pour l'instant.",
    text: "Les extractions de pacte et ce qu'elles ont rapporté.",
  },
];

/**
 * Page d'accueil : présentation de l'overlay de bureau, rubrique par rubrique, puis
 * téléchargement. Seuls la version et les tailles sont dynamiques (`OverlayReleaseService`).
 */
@Component({
  selector: 'app-landing',
  imports: [
    FeatureSectionComponent,
    ImageZoomComponent,
    LayoutCompareComponent,
    OverlayDownloadComponent,
    SectionRailComponent,
    SettingsPairComponent,
    SiteFooterComponent,
    SiteHeaderComponent,
    ToggleGroupComponent,
  ],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css',
})
export class LandingComponent {
  protected readonly release = inject(OverlayReleaseService);
  protected readonly img = IMG;
  protected readonly logo = APP_LOGO;
  protected readonly rail = RAIL;
  protected readonly combatSpecs = COMBAT_SPECS;
  protected readonly lootSpecs = LOOT_SPECS;
  protected readonly alertSpecs = ALERT_SPECS;
  protected readonly alertTabs = ALERT_TABS;
  protected readonly historyTabs = HISTORY_TABS;
  protected readonly modules = MODULES;
  protected readonly layouts = LAYOUTS;
  protected readonly settingsTabs = SETTINGS_TABS;

  protected readonly alertTab = signal('drop');
  protected readonly historyTab = signal('combats');
  protected readonly alertShot = computed(() => pick(ALERT_TABS, this.alertTab()));
  protected readonly historyShot = computed(() => pick(HISTORY_TABS, this.historyTab()));

  constructor() {
    // Précharge les captures de l'historique : la bascule d'onglet ne clignote pas.
    afterNextRender(() => {
      for (const tab of HISTORY_TABS) new Image().src = tab.src;
    });
  }
}

function pick(tabs: readonly ShotTab[], id: string): ShotTab {
  return tabs.find((tab) => tab.id === id) ?? tabs[0];
}
