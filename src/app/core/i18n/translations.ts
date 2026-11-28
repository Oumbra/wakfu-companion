import { AppLocale } from '../services/i18n.service';

/**
 * Dictionnaire de traduction de l'interface (hors noms d'objets, gérés
 * séparément via `I18nService.translateItemName` + `wakfu-items.data.ts`,
 * et hors texte brut du jeu — chat, sorts, noms de monstres — non traduit).
 */
export const TRANSLATIONS: Record<AppLocale, Record<string, string>> = {
  fr: {
    'date.today': "Aujourd'hui",
    'date.yesterday': 'Hier',
    'date.dayBeforeYesterday': 'Avant-hier',
    'setup.dropTitle': 'GLISSEZ « wakfu.log » ICI',
    'setup.dropSub': 'ou cliquez pour parcourir vos fichiers',
    'setup.hint.button': 'Astuce',
    'setup.hint.tooltip': 'Où trouver ce fichier ?',
    'setup.hint.alt':
      "Capture d'écran de l'explorateur de fichiers montrant l'emplacement du fichier wakfu.log",
    'setup.pathLabel': 'Chemin par défaut :',
    'setup.reconnect.label': 'Fichier précédemment connecté :',
    'setup.reconnect.button': 'Reconnecter',
    'setup.reconnect.warning':
      'Le navigateur exige une confirmation à chaque ouverture, pour des raisons de sécurité.',
    'setup.reconnect.chooseOther': 'Choisir un autre fichier',
    'setup.unsupported.message':
      "Ce navigateur ne permet pas de lire wakfu.log en continu. Utilisez l'un des navigateurs compatibles ci-dessous.",
    'setup.unsupported.download': 'Télécharger',
    'setup.why.link': 'Pourquoi ?',
    'setup.why.body':
      "Wakfu Companion doit lire votre fichier wakfu.log en continu, au fur et à mesure que le jeu y ajoute de nouvelles lignes, pour afficher vos dégâts, votre butin et votre chat en temps réel.<br>Un simple champ d'import de fichier ne capture qu'une photo figée au moment de la sélection et ne détecterait jamais les lignes ajoutées ensuite. Seule <a href=\"https://developer.mozilla.org/en-US/docs/Web/API/File_System_API\" target=\"_blank\">l'API File System Access</a> du navigateur permet de garder une connexion vivante vers le fichier sur votre disque — elle n'est aujourd'hui disponible que sur les navigateurs basés sur Chromium (Chrome, Edge, Opera...), d'où la liste de navigateurs compatibles.<br>Aucune donnée n'est envoyée où que ce soit : la lecture se fait entièrement en local, dans votre navigateur.",
    'setup.mobileSkip.button': 'Continuer sans fichier de log',
    'setup.mobileSkip.loginPrompt':
      'Connectez-vous avec Discord ou Google pour continuer sans fichier de log — vos personnages et votre suivi resteront accessibles depuis votre compte.',
    'setup.mobileSkip.simulatedFileName': 'Sans fichier de log',
    'setup.overlaySkip.calloutTooltip':
      'Vous utilisez Wakfu Overlay ? Il lit déjà wakfu.log pour vous : continuez sans fichier.',
    'setup.overlaySkip.simulatedFileName': 'Overlay',

    'app.goHome': "Retour à l'accueil",
    'app.reset': 'Réinitialiser',
    'app.confirmReset': 'Réinitialiser la session ?',
    'app.changeFile': 'Changer de fichier',
    'app.menu': 'Menu',
    'app.theme': 'Thème',
    'app.themeDark': 'Thème sombre',
    'app.themeLight': 'Thème clair',
    'app.language': 'Langue',
    'app.gameServerUnset': 'Non renseigné',
    'app.gameServerUnsetTooltip': 'Serveur de jeu non renseigné',
    'app.gameServerFromCharacter': 'Serveur déduit du personnage {{name}}',
    'app.catalogUnavailable':
      'Catalogue Ankama indisponible : noms et icônes des objets/monstres non reconnus pour le moment.',
    'app.loading': 'Chargement...',

    'damageMeter.header': 'Combat en cours',
    'damageMeter.combatInfo': 'Informations de combat',
    'damageMeter.allies': 'Alliés',
    'damageMeter.enemies': 'Ennemis',
    'damageMeter.emptyAllies': "Aucun allié n'a encore infligé de dégâts.",
    'damageMeter.emptyEnemies': "Aucun ennemi n'a encore infligé de dégâts.",
    'damageMeter.emptyCharactersHistory': "Aucun personnage n'a infligé de dégâts.",
    'damageMeter.emptyEnemiesHistory': "Aucun ennemi n'a infligé de dégâts.",
    'damageMeter.statDamage': 'Dommage',
    'damageMeter.statArmor': 'Armure',
    'damageMeter.statHeal': 'Soin',
    'damageMeter.emptyAlliesArmor': "Aucun allié n'a encore donné d'armure.",
    'damageMeter.emptyEnemiesArmor': "Aucun ennemi n'a encore donné d'armure.",
    'damageMeter.emptyCharactersHistoryArmor': "Aucun personnage n'a donné d'armure.",
    'damageMeter.emptyEnemiesHistoryArmor': "Aucun ennemi n'a donné d'armure.",
    'damageMeter.emptyAlliesHeal': "Aucun allié n'a encore soigné.",
    'damageMeter.emptyEnemiesHeal': "Aucun ennemi n'a encore soigné.",
    'damageMeter.emptyCharactersHistoryHeal': "Aucun personnage n'a soigné.",
    'damageMeter.emptyEnemiesHistoryHeal': "Aucun ennemi n'a soigné.",
    'damageMeter.noFight': 'Aucun combat détecté pour le moment.',
    'damageMeter.won': 'Victoire',
    'damageMeter.lost': 'Défaite',
    'damageMeter.interrupted': 'Interrompu',
    'damageMeter.interruptedHint':
      "Le jeu a été fermé pendant ce combat : aucune fin de combat n'a été enregistrée (ni victoire, ni défaite).",
    'damageMeter.breach': 'Brèche',
    'damageMeter.ultimateBreach': 'Brèche ultime',
    'damageMeter.combatTab': 'Combat {{n}}',
    'damageMeter.turns': 'tours',
    'damageMeter.minutes': 'min',
    'damageMeter.seconds': 'sec.',
    'damageMeter.loot': 'Butin',
    'damageMeter.noLoot': 'Aucun butin ramassé.',
    'damageMeter.lootSearchPlaceholder': 'Rechercher un objet...',
    'damageMeter.lootSearchClear': 'Effacer la recherche',
    'damageMeter.trackHint': 'Clic droit pour suivre',
    'damageMeter.classHint': 'Clic droit pour changer la classe/sexe',
    'damageMeter.sortName': 'Nom',
    'damageMeter.sortQuantity': 'Quantité',
    'damageMeter.sortRarity': 'Rareté',
    'damageMeter.koTitle': 'KO',
    'damageMeter.fledTitle': 'A fui',
    'damageMeter.classOf': '{{#if name}}Classe de {{name}}{{else}}Classes{{/if}}',
    'damageMeter.reassignHint': 'Clic droit pour réattribuer',
    'damageMeter.reassignTitle': 'Réattribuer {{spell}}',
    'damageMeter.reassignEmpty': 'Aucune autre entité disponible.',
    'damageMeter.viewCumulative': 'Cumulé',
    'damageMeter.viewTurn': 'Tour',
    'damageMeter.turnLabel': 'Tour {{n}}',
    'damageMeter.prevTurn': 'Tour précédent',
    'damageMeter.nextTurn': 'Tour suivant',
    'items.interactTitle': 'Interagir',
    'items.interactTooltip': 'Clic droit pour interagir',
    'items.correctableTooltip': 'Clique pour corriger',
    'items.doubtfulLootTooltip':
      'Provenance non confirmée : cet objet ne fait pas partie du butin connu des monstres de ce combat.',
    'items.follow': 'Suivre',
    'items.alreadyWatched': 'Déjà suivi',
    'items.modifyQuantity': 'Modifier',
    'items.quantityDecrease': 'Diminuer la quantité',
    'items.quantityIncrease': 'Augmenter la quantité',
    'items.unknown': 'Objet inconnu',
    'classPicker.showIcons': 'Petites icônes',
    'classPicker.showPortraits': 'Grands portraits',
    'classPicker.showMale': 'Afficher les icônes masculines',
    'classPicker.showFemale': 'Afficher les icônes féminines',
    'damageMeter.items': 'objet(s)',
    'damageMeter.experience': 'Expérience',

    'tracker.header': 'Suivi',
    'tracker.searchPlaceholder': "Nom de l'ennemi ou de la ressource à suivre...",
    'tracker.add': 'Ajouter',
    'tracker.empty': 'Ajoutez un ennemi ou une ressource à suivre.',
    'tracker.remove': 'Retirer',
    'tracker.reset': 'Remettre à zéro',
    'tracker.bulkDeleteStart': 'Suppression multiple',
    'tracker.bulkDeleteExit': 'Quitter la sélection',
    'tracker.bulkDeleteConfirm': 'Supprimer ({{count}})',
    'tracker.bulkDeleteAllConfirm': 'Supprimer tout',
    'tracker.bulkDeleteCheckboxTooltip': 'Sélectionner',
    'tracker.countUpMode': 'Incrémental',
    'tracker.countDownMode': 'Décompte',
    'tracker.countdownTargetHint': 'Valeur de départ du décompte',
    'tracker.countdownTargetDecrease': "Diminuer l'objectif",
    'tracker.countdownTargetIncrease': "Augmenter l'objectif",
    'tracker.countdownProgressTooltip': '{{mode}} · {{percent}}%',
    'tracker.countdownTargetLocked': 'Cible fixée à la création',
    'tracker.countdownAlertTitle': 'Compteur épuisé !',
    'tracker.goalMode': 'Objectif',
    'tracker.goalTargetHint': "Quantité à atteindre pour l'objectif",
    'tracker.goalAlertTitle': 'Objectif atteint !',
    'tracker.monsters': 'Monstres',
    'tracker.items': 'Objets',
    'tracker.confirmDelete': 'Retirer ?',
    'tracker.confirmYes': 'Oui',
    'tracker.confirmNo': 'Non',
    'tracker.closeSearch': 'Fermer',
    'tracker.recipeTooltip': 'Suivre les objets de la recette',
    'tracker.recipeModalTitle': 'Suivre les objets de la recette',
    'tracker.recipeQuantityLabel': 'Quantité',
    'tracker.recipeConfirm': 'Valider',
    'tracker.recipeNestTooltip': "Suivre les ingrédients de cet objet plutôt que l'objet lui-même",
    'itemCategory.equipment': 'Equipements',
    'itemCategory.resources': 'Ressources',
    'itemCategory.sublimations': 'Sublimations',
    'itemCategory.harvests': 'Récoltes',
    'itemCategory.havenBag': 'Havre-Sac',
    'itemCategory.cosmetics': 'Cosmétiques',
    'itemCategory.craft': 'Craft',
    'itemCategory.misc': 'Divers',
    'itemCategory.monsters': 'Monstres',
    'wakfuAutocomplete.allCategories': 'Tout',
    'wakfuAutocomplete.noResultInCategory': 'Aucun résultat dans cette catégorie',

    'history.header': 'Historique',
    'history.tabCombats': 'Combats',
    'history.splitCombatsHeader': 'Combats',
    'history.collapseHint': 'Réduire',
    'history.expandHint': 'Agrandir',
    'history.search.placeholder': 'Rechercher un ennemi, un allié, un objet...',
    'history.search.clear': 'Effacer la recherche',
    'history.search.empty': 'Aucun combat ne correspond à cette recherche.',
    'history.group.day': 'Jour',
    'history.group.origin': 'Origine',
    'history.group.type': 'Donjons & familles',
    'history.group.session': 'Session en cours',
    'history.group.account': 'Historique du compte',
    'history.group.otherType': 'Autres combats',
    'history.group.fightCount': '{{count}} combat',
    'history.group.fightCountPlural': '{{count}} combats',
    'history.group.dungeonCount': '{{count}} donjon',
    'history.group.dungeonCountPlural': '{{count}} donjons',
    'history.group.collapseAll': 'Tout replier',
    'history.group.expandAll': 'Tout déplier',
    'history.source.error': 'Historique du compte indisponible',
    'history.source.loadMore': 'Charger plus',
    'history.source.loadRange': 'Choisir la portée du chargement',
    'history.source.loadWeek': '1 semaine',
    'history.source.loadMonth': '1 mois',
    'history.source.loadYear': '1 an',

    'purchases.header': 'Achats',
    'purchases.searchPlaceholder': 'Rechercher un objet ou une date...',
    'purchases.empty': 'Aucun achat enregistré.',
    'purchases.sortNewestFirst': 'Plus récent en premier',
    'purchases.sortOldestFirst': 'Plus ancien en premier',
    'purchases.hdvSource': 'Hôtel de vente',
    'purchases.reassignLines': 'Lignes à réattribuer',
    'purchases.reassignNoSelection': 'Sélectionnez au moins une ligne',

    'trades.header': 'Échanges',
    'trades.searchPlaceholder': 'Rechercher un objet, une date ou un personnage...',
    'trades.empty': 'Aucun échange enregistré.',
    'pacts.header': 'Pacte',
    'pacts.searchPlaceholder': 'Rechercher un objet ou une date...',
    'pacts.empty': 'Aucune extraction de pacte enregistrée.',
    'pacts.emptyLoot': 'Aucun objet de pacte pour le moment.',
    'trades.acquired': 'Acquis',
    'trades.given': 'Cédés',
    'trades.kamas': 'Kamas',

    'profile.button': 'Profil',
    'profile.title': 'Mon profil',
    'profile.back': 'Retour',
    'profile.exportData': 'Exporter mes données',
    'profile.importData': 'Importer des données',
    'bugReport.open': 'Signaler un bug',
    'bugReport.title': 'Signaler un bug',
    'bugReport.intro':
      "Pour nous aider à corriger un bug, envoyez-nous votre fichier wakfu.log anonymisé. Il contient tout ce qu'il faut pour reproduire le problème, sans vos données personnelles.",
    'bugReport.step1':
      'Choisissez votre fichier wakfu.log ci-dessous : une copie anonymisée, « {{fileName}} », est téléchargée automatiquement.',
    'bugReport.step2':
      "Joignez-la à un e-mail décrivant le problème (ce que vous faisiez, ce qui était attendu, l'heure approximative) et envoyez-le à",
    'bugReport.removedTitle': 'Ce qui est retiré ou remplacé :',
    'bugReport.removedPrivate': 'les messages privés, supprimés entièrement ;',
    'bugReport.removedNames':
      'les pseudonymes, identifiants de personnage et comptes Ankama, remplacés par « Anonyme-… » ;',
    'bugReport.removedChat':
      'le contenu des messages de chat public, remplacé par du texte neutre ;',
    'bugReport.removedTechnical':
      "le jeton de connexion, le nom d'utilisateur de votre ordinateur, votre adresse IP locale et les adresses e-mail.",
    'bugReport.localOnly':
      "L'anonymisation se fait entièrement dans votre navigateur : votre fichier n'est envoyé nulle part.",
    'bugReport.pickFile': 'Choisir wakfu.log et anonymiser',
    'bugReport.done':
      '« {{fileName}} » téléchargé : {{players}} joueur(s) anonymisé(s), {{privateMessages}} message(s) privé(s) supprimé(s).',
    'bugReport.failed':
      "Impossible de lire ce fichier. Vérifiez qu'il s'agit bien de wakfu.log et réessayez.",
    'profile.importError': "Fichier invalide : ce n'est pas un export Wakfu Companion.",
    'profile.noPseudo': 'Aucun pseudo défini',
    'profile.editPseudo': 'Modifier le pseudo',
    'profile.pseudoPlaceholder': 'Votre pseudo...',
    'profile.avatarLabel': 'Avatar',
    'profile.avatarDesc': "Personnalisez votre pseudo et l'avatar affiché dans l'application.",
    'profile.avatarGalleryMmo': 'Galerie MMO',
    'profile.avatarGalleryBarbottine': 'Fan-Art - Barbottine',
    'profile.avatarGalleryHoopyon': 'Fan-Art - Hoopyon',
    'profile.avatarGalleryPapetona': 'Fan-Art - Papetona',
    'profile.avatarFanartCredit':
      'Tous les avatars sont disponibles à la sélection pour personnaliser les comptes Ankama, merci à eux !',
    'profile.avatarFanartLinkLabel': 'Voir tous les avatars sur mon compte Ankama',
    'profile.dashboardLayout.title': 'Disposition du tableau de bord',
    'profile.dashboardLayout.desc':
      'Choisis la position du menu et des objectifs, du chat, des combats, des achats, des échanges ou de leur regroupement sous une carte historique.',
    'profile.dashboardLayout.reset': 'Réinitialiser',
    'profile.dashboardLayout.defaultBadge': 'Réglage par défaut',
    'profile.dashboardLayout.summaryMenu': 'Menu : {{value}}',
    'profile.dashboardLayout.summaryKpi': 'Objectifs : {{value}}',
    'profile.dashboardLayout.summaryBodyEqualOne': 'Répartition égale (1 vue)',
    'profile.dashboardLayout.summaryBodyEqualMany': 'Répartition égale ({{count}} vues)',
    'profile.dashboardLayout.summaryBodyFocus': 'Mise en avant — {{target}}',
    'profile.dashboardLayout.summaryBodyFocusFallback': '(repli auto en attendant {{target}})',
    'profile.dashboardLayout.summaryBodyEmpty': 'aucune vue visible',
    'profile.dashboardLayout.menuTitle': 'Position du menu',
    'profile.dashboardLayout.menuDesc':
      "Le rail de navigation longe un bord de l'écran, ou se replie sous l'en-tête.",
    'profile.dashboardLayout.menu.left.name': 'Gauche',
    'profile.dashboardLayout.menu.left.desc': 'Rail vertical le long du bord gauche.',
    'profile.dashboardLayout.menu.right.name': 'Droite',
    'profile.dashboardLayout.menu.right.desc': 'Rail vertical le long du bord droit.',
    'profile.dashboardLayout.menu.topLeft.name': 'Haut · aligné à gauche',
    'profile.dashboardLayout.menu.topLeft.desc':
      "Bande horizontale sous l'en-tête, icônes à gauche.",
    'profile.dashboardLayout.menu.topRight.name': 'Haut · aligné à droite',
    'profile.dashboardLayout.menu.topRight.desc':
      "Bande horizontale sous l'en-tête, icônes à droite.",
    'profile.dashboardLayout.kpiTitle': 'Position des objectifs',
    'profile.dashboardLayout.kpiDesc':
      "Les objectifs, c'est la liste que tu constitues toi-même (monstres, objets à surveiller) — jamais un panneau séparé.",
    'profile.dashboardLayout.kpi.top.name': 'Ligne, en haut',
    'profile.dashboardLayout.kpi.top.desc': 'Bande horizontale au-dessus des panneaux.',
    'profile.dashboardLayout.kpi.bottom.name': 'Ligne, en bas',
    'profile.dashboardLayout.kpi.bottom.desc': 'Bande horizontale sous les panneaux.',
    'profile.dashboardLayout.kpi.left.name': 'Colonne, à gauche',
    'profile.dashboardLayout.kpi.left.desc': "Liste verticale, pratique avec beaucoup d'objectifs.",
    'profile.dashboardLayout.kpi.right.name': 'Colonne, à droite',
    'profile.dashboardLayout.kpi.right.desc': 'Même liste verticale, le long du bord droit.',
    'profile.dashboardLayout.historyTitle': "Regroupement de l'historique",
    'profile.dashboardLayout.historyDesc':
      'Par défaut, Achats, Échanges et Pacte sont regroupés dans « Historique » et Combats a sa propre carte. Coche-en au moins deux pour former un bloc Historique.',
    'profile.dashboardLayout.historyOn': 'Regroupée dans « Historique ».',
    'profile.dashboardLayout.historyOff': 'Sa propre carte.',
    'profile.dashboardLayout.historyGroupNeedsTwo': 'Coche au moins 2 éléments pour les regrouper.',
    'profile.dashboardLayout.historySplitSummaryOne': "→ 1 carte d'historique : {{names}}",
    'profile.dashboardLayout.historySplitSummaryMany':
      "→ {{count}} cartes d'historique : {{names}}",
    'profile.dashboardLayout.orderTitle': 'Ordre des blocs',
    'profile.dashboardLayout.orderDesc':
      "Glisse une carte sur une autre pour échanger leur place, ou utilise les flèches qui apparaissent au survol. En mise en avant, seules les cartes secondaires (empilées à côté) peuvent changer d'ordre entre elles — la carte mise en avant se choisit juste au-dessus.",
    'profile.dashboardLayout.orderHint':
      'Cet aperçu montre toutes les cartes actives, même celles repliées en ce moment sur le vrai tableau de bord.',
    'profile.dashboardLayout.bodyTitle': 'Composition du corps',
    'profile.dashboardLayout.bodyDesc': 'Ce qui reste une fois le menu et les objectifs placés.',
    'profile.dashboardLayout.body.equal.name': 'Répartition égale',
    'profile.dashboardLayout.body.equal.desc':
      'Toutes les cartes visibles au même format, jamais plus de 2 colonnes.',
    'profile.dashboardLayout.body.focus.name': 'Mise en avant',
    'profile.dashboardLayout.body.focus.desc':
      'Une carte prend le plus de place, les autres se répartissent à égalité à côté.',
    'profile.dashboardLayout.focusTargetLabel': 'Vue à mettre en avant',
    'profile.dashboardLayout.focusTargetHint':
      "Si la vue choisie n'est pas visible, la répartition égale s'applique en attendant qu'elle le redevienne.",
    'profile.dashboardLayout.focusSideLabel': 'Côté des autres sections',
    'profile.dashboardLayout.focusSide.left': 'Sections à gauche',
    'profile.dashboardLayout.focusSide.right': 'Sections à droite',
    'profile.dashboardLayout.slot.menu': 'Menu',
    'profile.dashboardLayout.slot.kpi': 'Objectifs',
    'profile.dashboardLayout.slot.histCombats': 'Combats',
    'profile.dashboardLayout.slot.purchases': 'Achats',
    'profile.dashboardLayout.slot.trades': 'Échanges',
    'profile.dashboardLayout.slot.pacts': 'Pacte',
    'profile.dashboardLayout.slot.chat': 'Chat',
    'profile.dashboardLayout.slot.recap': 'Récap de session',
    'profile.dashboardLayout.slot.histGroupFull': 'Historique',
    'profile.dashboardLayout.slot.histGroupLegend': 'Historique (regroupé)',
    'profile.dashboardLayout.slot.histGroupPartial': 'Historique ({{parts}})',
    'profile.themeLabel': 'Thème',
    'profile.themeHint':
      "Choisissez l'apparence de l'application, sombre ou l'une des 4 variantes claires.",
    'profile.themeDark': 'Sombre',
    'profile.themeA': 'Ardoise',
    'profile.themeB': 'Parchemin',
    'profile.themeC': 'Nordique',
    'profile.themeD': 'Contraste élevé',
    'profile.colorblindLabel': 'Mode daltonien',
    'profile.colorblindOff': 'Désact.',
    'profile.colorblindRedGreen': 'Protanopie & Deutéranopie',
    'profile.colorblindRedGreenShort': 'Prot./Deut.',
    'profile.colorblindTritanopia': 'Tritanopie',
    'profile.colorblindTritanopiaShort': 'Trit.',
    'profile.colorblindHint':
      'Corrige les couleurs sensibles (victoire/défaite, dégâts élémentaires) selon le type de daltonisme choisi.',
    'profile.colorblindSwatchEarth': 'Terre',
    'profile.colorblindSwatchWater': 'Eau',
    'profile.colorblindSwatchLight': 'Lumière',
    'profile.colorblindSwatchCommon': 'Rareté commune',
    'profile.colorblindSwatchRare': 'Rareté rare',
    'profile.colorblindSwatchMythical': 'Rareté mythique',
    'profile.colorblindSwatchLegendary': 'Rareté légendaire',
    'profile.colorblindSwatchRelic': 'Rareté relique',
    'profile.colorblindSwatchMemory': 'Rareté souvenir',
    'profile.colorblindSwatchEpic': 'Rareté épique',
    'profile.tabAvatar': 'Avatar',
    'profile.tabColorblind': 'Daltonisme',
    'profile.tabAlerts': 'Alertes',
    'profile.tabCharacters': 'Personnages',
    'profile.tabConnection': 'Connexion',
    'profile.tabListTooltip': 'Tous les onglets',
    'profile.railIdentity': 'Identité',
    'profile.railCustomization': 'Personnalisation',
    'profile.railAccessibility': 'Accessibilité',
    'profile.railSoundAlerts': 'Alertes sonores',
    'profile.railCollapse': 'Réduire',
    'profile.railExpand': 'Agrandir',
    'profile.soundItemsLabel': 'Alerte',
    'profile.alertsDesc':
      "Objets qui déclenchent une alerte sonore et un message à l'écran lorsqu'ils sont ramassés.",
    'profile.testSound': "Tester le son de l'alerte",
    'profile.soundItemPlaceholder': 'Ajouter un objet à surveiller…',
    'profile.followedItemsLabel': 'Objets suivis',
    'profile.soundOn': 'Son activé',
    'profile.soundOff': 'Son coupé (message conservé)',
    'profile.lootAlertTitle': 'Objet obtenu !',
    'profile.closeToast': 'Fermer',
    'profile.lootAlertSoundBlocked':
      'Son bloqué par le navigateur : cliquez sur la page pour l’activer.',
    'profile.alertTimingLabel': "Fermeture de l'alerte",
    'profile.secondsUnit': 'sec.',
    'profile.autoCloseLabel': 'Auto',
    'profile.manualCloseLabel': 'Manuelle',
    'profile.manualCloseTooltip': "Le toast se fermera à l'appui du bouton ×.",
    'profile.autoCloseTooltipSingular':
      'Le toast se fermera automatiquement au bout de {{seconds}} seconde.',
    'profile.autoCloseTooltipPlural':
      'Le toast se fermera automatiquement au bout de {{seconds}} secondes.',
    'profile.rosterLabel': 'Personnages',
    'profile.rosterDesc':
      'Déclarez vos personnages pour les distinguer des ennemis dans le suivi et calculer vos gains par compte.',
    'profile.rosterEmptyState':
      'Aucun personnage sur ce compte pour le moment — ajoutez-en un ci-dessus pour le retrouver dans le suivi.',
    'profile.gameServerNone': 'Aucun',
    'profile.rosterAddAccount': 'Ajouter un compte',
    'profile.rosterEmpty': 'Aucun compte déclaré.',
    'profile.rosterAccountPlaceholder': 'Nom du compte...',
    'profile.rosterRemoveAccount': 'Supprimer ce compte',
    'profile.rosterRenameAccount': 'Renommer ce compte',
    'profile.rosterAccountNameLabel': 'Nom de compte',
    'profile.rosterAccountServerLabel': 'Serveur',
    'profile.rosterAddCharacter': 'Ajouter un personnage',
    'profile.rosterCharacterNamePlaceholder': 'Nom du personnage...',
    'profile.rosterPickClass': 'Choisir la classe',
    'profile.rosterDefaultAccountLabel': 'Principal',
    'profile.rosterUnnamedAccount': 'Compte {{index}}',
    'profile.rosterRenameCharacter': 'Renommer ce personnage',
    'profile.rosterRemoveCharacter': 'Supprimer ce personnage',
    'profile.confirmRemoveAccount': 'Supprimer ce compte ?',
    'profile.confirmDeleteCharacter': 'Supprimer ce personnage ?',
    'profile.rosterViewList': 'Vue liste',
    'profile.rosterViewGrid': 'Vue grille',
    'profile.rosterCharacterCountOne': '{{n}} Personnage',
    'profile.rosterCharacterCountMany': '{{n}} Personnages',

    'chat.header': 'Chat',
    'chat.collapseHint': 'Réduire',
    'chat.expandHint': 'Agrandir',
    'chat.filtersToggle': 'Recherche',
    'chat.filterPlaceholder': 'Rechercher les messages...',
    'chat.filterChannelGlobal': 'Global',
    'chat.empty': 'Aucun message pour le moment.',
    'chat.scrollToBottom': 'Aller en bas',
    'chat.channel.proximite': 'Proximité',
    'chat.channel.groupe': 'Groupe',
    'chat.channel.guilde': 'Guilde',
    'chat.channel.recrutement': 'Recrutement',
    'chat.channel.commerce': 'Commerce',
    'chat.channel.communaute': 'Communauté',

    'sessionRecap.title': 'Recap. de la session',
    // Titre affiché à la place du précédent une fois connecté (voir SessionRecapComponent) : la
    // carte ne se limite plus au récap de la session de fichier courante (switch Session/Jour/
    // Mois/Année, voir CLAUDE.md) — "Récap de session" n'aurait alors plus de sens.
    'sessionRecap.titleGeneric': 'Récap',
    'sessionRecap.duration': 'Durée',
    'sessionRecap.kamas': 'Kamas',
    'sessionRecap.earned': 'Gagné',
    'sessionRecap.spent': 'Dépensé',
    'sessionRecap.xpByCharacter': 'Expérience',
    'sessionRecap.noXp': 'Aucune XP enregistrée pour le moment.',
    'sessionRecap.combats': 'Combats',
    'sessionRecap.wins': 'Victoire',
    'sessionRecap.losses': 'Défaite',
    'sessionRecap.challenges': 'Challenges',
    'sessionRecap.challengePassed': 'Réussi',
    'sessionRecap.challengeFailed': 'Échoué',
    'sessionRecap.showMore': 'Afficher plus',
    'sessionRecap.showLess': 'Réduire',
    'sessionRecap.lootSearchPlaceholder': 'Rechercher un objet…',
    'sessionRecap.period.session': 'Session',
    'sessionRecap.period.day': 'Jour',
    'sessionRecap.period.month': 'Mois',
    'sessionRecap.period.year': 'Année',
    'sessionRecap.period.loading': 'Chargement…',
    'sessionRecap.period.error': 'Impossible de charger ces statistiques.',
    'sessionRecap.period.kamasFromCombat': 'Combats',
    'sessionRecap.period.kamasFromHdvSales': 'Hôtel de vente',
    'sessionRecap.period.kamasSpentOnPurchases': 'Achats',
    'sessionRecap.period.kamasTradesAcquired': 'Échanges reçus',
    'sessionRecap.period.kamasTradesGiven': 'Échanges donnés',
    'sessionRecap.period.prev': 'Période précédente',
    'sessionRecap.period.next': 'Période suivante',
    'sessionRecap.period.noDungeon': 'Hors donjon',
    'sessionRecap.period.noDungeons': 'Aucun combat sur cette période.',
    'sessionRecap.period.noFamily': 'Famille inconnue',
    'sessionRecap.period.otherFamily': 'Autres',
    'sessionRecap.period.familiesSection': 'Familles',
    'sessionRecap.period.pickDate': 'Choisir une date',
    'sessionRecap.period.dungeonType.twoRooms': 'Donjon 2 salles',
    'sessionRecap.period.dungeonType.threeRooms': 'Donjon 3 salles',
    'sessionRecap.period.dungeonType.fourRooms': 'Donjon 4 salles',
    'sessionRecap.period.dungeonType.threePlayers': 'Donjon 3 joueurs',
    'sessionRecap.period.dungeonType.ultimateBoss': 'Boss ultime',
    'sessionRecap.period.dungeonType.breach': 'Brèche',
    'sessionRecap.period.dungeonType.ultimateBreach': 'Brèche ultime',
    'sessionRecap.period.dungeonType.arcade': 'Donjon arcade',
    'sessionRecap.period.dungeonTiles': 'Donjons',
    'sessionRecap.detail.cumulative': 'Cumulé',
    'sessionRecap.detail.byGroup': 'Donjon & Famille',
    'sessionRecap.detail.byType': 'Type',

    'help.tooltip': 'Comment ça marche ?',
    'help.combat.title': 'Combat en cours',
    'help.combat.body':
      "Le combat en cours s'affiche en tête de la carte Combats, lu en temps réel dans wakfu.log. Plusieurs combattants du même nom (ex. plusieurs ennemis identiques) sont numérotés #1, #2… pour rester distincts.\n\nEn cas de combats simultanés (plusieurs comptes), des onglets « Combat 1, Combat 2… » permettent de choisir lequel afficher.\n\nLe switch Cumulé/Tour bascule entre le total du combat et le détail d'un tour précis, navigable avec ‹ › ou les flèches du clavier. Le switch Dommage/Armure/Soin change la statistique affichée. La barre colorée sous chaque nom représente sa part du total.\n\nCliquer sur un nom déplie le détail par sort et par élément.\n\nGlisser-déposer un nom d'une liste à l'autre corrige un allié ou un ennemi mal classé.\n\nClic droit sur un allié : changer sa classe/son sexe affiché.\nClic droit sur un ennemi : l'ajouter au suivi.\nClic droit sur une ligne de sort (statistique Dommage) : réattribuer cette attaque et ses dégâts à un autre combattant, en cas d'erreur d'attribution automatique.\n\nUn clic sur l'en-tête « Combat en cours » le replie ; son badge indique le nombre de combats actifs.",
    'help.tracker.title': 'Suivi',
    'help.tracker.body':
      "Suit un compteur pour chaque objet ou ennemi ajouté, avancé automatiquement à chaque ramassage ou victoire. Le chargement initial du fichier ne compte pas : seules les nouvelles lignes font avancer les compteurs.\n\nLe bouton + ouvre une recherche (objets ET ennemis) ; sur mobile, elle est toujours visible.\n\nLe switch de mode choisit entre incrémental (part de 0, monte sans limite), décompte (part de la cible, descend jusqu'à 0 puis déclenche une alerte) et objectif (part de 0, monte jusqu'à la cible puis déclenche une alerte). Les puces 10 à 1000 s'ajoutent à la cible (Alt+clic pour retirer). La cible est fixée à la création.\n\nL'icône recette (objets ayant une recette de métier connue) crée en un clic un décompte pour chaque ingrédient, multiplié par la quantité souhaitée — y compris pour les ingrédients ayant eux-mêmes une recette, imbricable en cascade. Un ingrédient déjà suivi voit sa cible s'additionner.\n\nSur ordinateur, cliquer sur une tuile la déplie (nom complet, valeur courante modifiable à la main, bouton de remise à zéro) et le glisser-déposer réordonne le suivi.\n\nÀ partir de 3 entrées, le bouton − active la sélection multiple. Sans sélection, « Supprimer tout » vide le suivi sans demander de confirmation.",
    'help.fightHistory.title': 'Historique > Combats',
    'help.fightHistory.body':
      "Conserve les 30 derniers combats de la session en mémoire : résultat (victoire, défaite ou interrompu), nombre de tours, durée, dégâts par personnage/ennemi, butin et XP. Connecté à un compte, l'historique complet est en plus sauvegardé sans limite et rechargeable au-delà via le bouton « Charger plus » (la flèche voisine choisit la portée : 1 semaine, 1 mois ou 1 an) ; en invité, seuls ces 30 derniers combats restent consultables.\n\nLe champ de recherche filtre les combats par ennemi, allié ou objet de butin.\n\nLes combats se regroupent selon trois modes, au choix (boutons au-dessus de la liste) : Jour, Origine (session en cours séparée de l'historique du compte, connecté uniquement) et Donjons & familles (par donjon/brèche, ou par famille de monstre). Le bouton voisin replie ou déplie tous les groupes.\n\nLes combats d'un même donjon (salles successives et tentative(s) de boss) sont automatiquement rassemblés sous une seule entrée repliée, pour ne pas noyer le boss au milieu des salles — nombre de combats et durée totale du run remplacent le détail individuel tant qu'elle reste repliée. Quand la pierre de ce donjon figure dans le butin du combat de boss, un badge s'affiche sur son illustration.\n\nL'illustration du combat priorise un boss de donjon, puis un archimonstre, un dominant, ou à défaut le monstre ayant infligé le plus de dégâts.\n\nUn combat déplié propose les mêmes switchs Cumulé/Tour et Dommage/Armure/Soin que le combat en cours. Son butin (victoires uniquement) se trie par nom, quantité ou rareté.\n\nClic droit sur un objet du butin (ou clic sur sa clé) : corriger son identité quand plusieurs objets portent ce nom.\nClic droit sur un allié : changer sa classe/son sexe affiché.\nClic droit sur une ligne de sort du détail d'un combattant : réattribuer cette attaque à un autre combattant.",
    'help.purchases.title': 'Historique > Achats',
    'help.purchases.body':
      "Détecte automatiquement un achat (marchand ou Hôtel de Vente) quand une perte de kamas est immédiatement suivie du ramassage d'un objet. Une récupération de kamas à l'Hôtel de Vente (gain de kamas hors combat et hors échange) est elle aussi enregistrée ici, sous la source « Hôtel de vente », sans objet ni quantité.\n\nRegroupés par jour, triables du plus récent au plus ancien (ou l'inverse) et filtrables par une recherche (nom d'objet ou date). Connecté à un compte, l'historique complet est sauvegardé sans limite et rechargeable jour par jour via le bouton « Charger plus » (la flèche voisine choisit la portée : 1 semaine, 1 mois ou 1 an) ; en invité, seuls les achats de la session en cours sont visibles.\n\nClic droit sur un objet : l'ajouter au suivi en un clic (« + Suivre ») et, quand plusieurs objets portent ce nom, corriger son identité.",
    'help.trades.title': 'Historique > Échanges',
    'help.trades.body':
      "Enregistre les échanges de la fenêtre de troc avec un AUTRE joueur : objets et kamas donnés/reçus.\n\nLes échanges entre deux personnages de votre propre roster (déclarés en Profil > Personnages) ne sont PAS historisés : ce ne sont pas de vrais échanges avec un autre joueur.\n\nRegroupés par jour, triables du plus récent au plus ancien (ou l'inverse) et filtrables par une recherche (personnage, objet ou date). Connecté à un compte, l'historique complet est sauvegardé sans limite et rechargeable via le bouton « Charger plus » (la flèche voisine choisit la portée : 1 semaine, 1 mois ou 1 an) ; en invité, seuls les échanges de la session en cours sont visibles.\n\nClic droit sur un objet donné ou reçu : corriger son identité quand plusieurs objets portent ce nom.",
    'help.pacts.title': 'Historique > Pacte',
    'help.pacts.body':
      "La feature « Pacte » du jeu détourne le butin de vos combats vers une dimension séparée : vos combats n'affichent alors plus aucun butin propre, les objets accumulés ne redevenant visibles qu'au moment d'une extraction manuelle en jeu.\n\nSans compte, cette carte n'apparaît qu'après une première extraction détectée dans le fichier de log ; avec un compte, elle est toujours visible. Chaque extraction garde sa propre ligne, horodatée, avec la liste complète des objets récupérés à ce moment-là — jamais fusionnée avec une autre extraction.\n\nRegroupées par jour, triables du plus récent au plus ancien (ou l'inverse) et filtrables par une recherche (nom d'objet ou date). Connecté à un compte, l'historique complet est sauvegardé sans limite et rechargeable via le bouton « Charger plus » (la flèche voisine choisit la portée : 1 semaine, 1 mois ou 1 an) ; en invité, seules les extractions de la session en cours sont visibles.\n\nClic droit sur un objet extrait : corriger son identité quand plusieurs objets portent ce nom.",
    'help.chat.title': 'Chat',
    'help.chat.body':
      "Affiche les messages du chat lus dans wakfu.log, classés par canal (Proximité, Groupe, Guilde, Recrutement, Commerce, Communauté).\n\nLes boutons de canal permettent de n'afficher que certains canaux.\n\nDes recherches personnalisées (texte + canal, ou Global pour tous les canaux) peuvent être ajoutées : elles portent sur le message ET sur le nom de son auteur. Un message qui correspond est mis en surbrillance et déclenche une alerte sonore — les recherches ne masquent aucun message, elles se contentent de le signaler.\n\nQuand le chat est réduit dans le menu, un compteur y indique le nombre de messages correspondant à vos recherches.\n\nLe défilement automatique s'arrête dès que vous remontez manuellement dans l'historique ; le bouton « ↓ » y revient.",
    'help.profileAlerts.title': 'Profil > Alertes',
    'help.profileAlerts.body':
      "Choisissez les objets qui déclenchent une alerte (son + message + confettis) à leur ramassage. La recherche « + » permet d'en ajouter d'autres que les 10 objets par défaut, ensuite retirables individuellement (croix sur la vignette) — contrairement aux objets par défaut, jamais supprimables.\n\nL'icône haut-parleur de chaque vignette active ou coupe le son de cet objet : son coupé, le message et les confettis s'affichent quand même. Le bouton test rejoue le son pour vérifier le réglage sans attendre un vrai ramassage.\n\nLe message se ferme automatiquement après le délai réglé ici (mode Auto), ou reste affiché jusqu'à fermeture manuelle (mode Manuelle).",
    'help.profileTheme.title': 'Profil > Accessibilité > Thème',
    'help.profileTheme.body':
      "Choisissez l'apparence de l'application : le thème sombre d'origine, ou l'une des 4 variantes claires (Ardoise, Parchemin, Nordique, Contraste élevé), chacune calibrée pour rester lisible sur fond clair.\n\nCe choix est indépendant du mode daltonien juste en dessous, mais les deux se combinent : les couleurs adaptées au daltonisme s'appliquent par-dessus le thème actif, sombre ou clair.",
    'help.profileColorblind.title': 'Profil > Accessibilité > Daltonisme',
    'help.profileColorblind.body':
      "Adapte les couleurs les plus sensibles de l'application (victoire/défaite, dégâts élémentaires, rareté d'objet, canaux de chat) au type de daltonisme choisi, pour qu'elles restent distinguables.\n\nProtanopie et deutéranopie sont regroupées sous une seule option : les deux se traduisent par la même confusion rouge-vert, donc la même correction s'applique.\n\nL'aperçu avant/après sous le sélecteur montre exactement les couleurs qui changent avec le profil actuellement choisi.",
    'help.profileCharacters.title': 'Profil > Personnages',
    'help.profileCharacters.body':
      "Déclarez ici les personnages de vos comptes : cela permet à l'application de vous reconnaître dans les logs et de bien distinguer vos échanges internes (entre vos propres personnages, jamais historisés) des échanges avec d'autres joueurs.\n\nPlusieurs comptes peuvent être ajoutés (multi-compte), chacun renommable ; le bouton « Ajouter un personnage » ouvre un formulaire (nom, classe, sexe) pour déclarer chaque personnage, et le glisser-déposer permet ensuite de réordonner les personnages d'un compte.\n\nChaque compte peut recevoir un serveur de jeu : utilisé pour associer l'historique et le badge serveur de l'en-tête au bon monde si vous jouez sur plusieurs serveurs.",
    'help.profileConnection.title': 'Profil > Connexion',
    'help.profileConnection.body':
      "Connectez-vous avec Discord ou Google pour retrouver vos réglages, vos personnages et votre suivi sur tous vos appareils.\n\nLa connexion est facultative : sans compte, l'application fonctionne exactement de la même façon et toutes vos données restent dans ce navigateur.\n\nNous ne gérons aucun mot de passe. Seule votre adresse e-mail vérifiée est conservée, pour reconnaître votre compte. Le contenu du chat de jeu n'est jamais envoyé.\n\nÀ la première connexion, si des données existent déjà localement et/ou sur le compte, vous choisissez vous-même quoi en faire : rien n'est jamais fusionné automatiquement.\n\nUn compte n'utilise qu'un seul fournisseur : connectez-vous toujours avec celui (Discord ou Google) qui a servi à le créer.\n\nUne fois connecté, ce même onglet permet de gérer vos appareils connectés (révocation), de forcer une synchronisation immédiate, d'exporter toutes vos données ou de supprimer votre compte.\n\nAvec ou sans compte, les boutons ↓ Exporter et ↑ Importer en haut du profil sauvegardent et restaurent vos réglages dans un fichier JSON.",

    'onboarding.helpButton': 'Pas-à-pas',
    'onboarding.prev': 'Précédent',
    'onboarding.next': 'Suivant',
    'onboarding.finish': 'Commencer à jouer',
    'onboarding.help.replay': 'Revoir tout le pas-à-pas',
    'onboarding.help.replayDesc': 'Depuis le début, {{count}} étapes',
    'onboarding.help.jumpTo': 'Aller directement à…',
    'onboarding.welcome.title': 'Bienvenue sur Wakfu Companion',
    'onboarding.welcome.desc':
      "Votre compagnon de jeu lit le journal de Wakfu en direct : dégâts, butin, kamas, chat, alertes. Six chapitres pour en faire le tour, à parcourir dans l'ordre ou à la carte.",
    'onboarding.chat.title': 'Le chat du jeu, filtré pour vous',
    'onboarding.done.title': 'Vous êtes prêt !',

    'onboarding.toc': 'Sommaire',
    'onboarding.skip': 'Passer au résumé',
    'onboarding.intro': 'Introduction',
    'onboarding.outro': 'Conclusion',
    'onboarding.chapterNumber': 'Chapitre {{n}}',
    'onboarding.chapterStep': '{{count}} étape',
    'onboarding.chapterSteps': '{{count}} étapes',
    'onboarding.track.label': 'Parcours',
    'onboarding.track.full': 'Complet',
    'onboarding.track.essential': 'Essentiel',
    'onboarding.zoomHint': 'Cliquer pour agrandir',
    'onboarding.chapter.start.label': 'Démarrer',
    'onboarding.chapter.start.desc': 'Fichier de log, en-tête',
    'onboarding.chapter.tracker.label': 'Suivi',
    'onboarding.chapter.tracker.desc': 'Compteurs, modes, recettes',
    'onboarding.chapter.fight.label': 'Combats',
    'onboarding.chapter.fight.desc': 'Direct, corrections, historique',
    'onboarding.chapter.history.label': 'Historique & récap',
    'onboarding.chapter.history.desc': 'Achats, échanges, pacte, bilan',
    'onboarding.chapter.chat.label': 'Chat & alertes',
    'onboarding.chapter.chat.desc': 'Canaux, recherches, butin',
    'onboarding.chapter.custom.label': 'Personnaliser',
    'onboarding.chapter.custom.desc': 'Profil, disposition, thèmes, compte',
    'onboarding.welcome.eyebrow': 'Pas-à-pas · {{count}} étapes',
    'onboarding.done.eyebrow': "C'est parti",
    'onboarding.done.intro': 'Deux réflexes pour la suite :',
    'onboarding.done.help1':
      '<b>Le « ? » de chaque panneau</b> explique en détail ses règles et ses limites.',
    'onboarding.done.help2':
      "<b>Le bouton Pas-à-pas de l'en-tête</b> rejoue ce guide ou saute directement à un chapitre. Sur mobile, il se trouve dans le menu ☰.",
    'onboarding.done.outro':
      'Lancez Wakfu, entrez en combat : vos chiffres arrivent tout seuls. Bon jeu !',
    'onboarding.setup.toc': 'Connecter wakfu.log',
    'onboarding.setup.title': 'Branchez votre fichier de log, une seule fois',
    'onboarding.setup.lede':
      "L'application lit wakfu.log en continu, en local dans votre navigateur. Aucune donnée de jeu ne part sur Internet.",
    'onboarding.setup.l1':
      "<b>Déposez le fichier</b>Glissez wakfu.log dans la zone ou cliquez pour l'ouvrir. Seul wakfu.log est accepté : wakfu_chat.log est refusé.",
    'onboarding.setup.l2':
      "<b>Astuce</b>Une capture de l'explorateur montre où se trouve le fichier.",
    'onboarding.setup.l3':
      "<b>Chemin par défaut</b>%AppData%\\zaap\\gamesLogs\\wakfu\\logs\\ : copiez-le dans la barre d'adresse de l'explorateur.",
    'onboarding.setup.l4':
      '<b>Pourquoi ?</b>Explique pourquoi seuls Chrome, Edge et Opera savent suivre le fichier en direct.',
    'onboarding.setup.l5':
      '<b>Sans fichier</b>Connectez-vous avec Discord ou Google : personnages et suivi restent accessibles, sans lecture en direct.',
    'onboarding.setup.l6':
      "<b>Wakfu Overlay</b>Vous l'utilisez déjà ? Il lit wakfu.log à votre place : continuez sans fichier.",
    'onboarding.setup.m1':
      '<b>Au retour</b> Le navigateur redemande une confirmation. Un clic sur « Reconnecter » suffit.',
    'onboarding.setup.m2':
      '<b>Navigateur incompatible</b> Firefox et Safari ne savent pas suivre un fichier en direct. Des liens vers les navigateurs compatibles sont proposés.',
    'onboarding.setup.m3':
      '<b>Sur mobile</b> Aucun navigateur ne lit le fichier : passez par « Continuer sans fichier de log » (5).',
    'onboarding.header.toc': "L'en-tête",
    'onboarding.header.title': "L'en-tête, votre tableau de commande",
    'onboarding.header.lede':
      'Tout ce qui concerne la session et vos préférences globales tient sur une seule ligne.',
    'onboarding.header.r1': 'Côté gauche : la session',
    'onboarding.header.r2': 'Côté droit : vos préférences',
    'onboarding.header.n1':
      '<b>Serveur</b> : déduit du dernier de vos personnages vu dans le log. « Non renseigné » ouvre Profil › Personnages.',
    'onboarding.header.n2':
      "<b>Changer de fichier</b> : oublie le fichier connecté et revient à l'écran de connexion.",
    'onboarding.header.n3':
      '<b>Réinitialiser</b> : remet la session à zéro, y compris les compteurs du suivi et vos corrections manuelles.',
    'onboarding.header.n4':
      '<b>Pas-à-pas</b> : rejouer ce guide ou sauter directement à un chapitre.',
    'onboarding.header.n5': '<b>Thème</b> : bascule sombre / clair.',
    'onboarding.header.n6': '<b>Langue</b> : français, anglais, espagnol ou portugais.',
    'onboarding.header.n7':
      '<b>Profil</b> : votre avatar. La pastille « NEW » signale une section de profil pas encore visitée.',
    'onboarding.trackAdd.toc': 'Ajouter un suivi',
    'onboarding.trackAdd.title': 'Suivez un objet ou un monstre en deux clics',
    'onboarding.trackAdd.lede':
      'Le suivi compte automatiquement vos ramassages et vos victoires à chaque nouvelle ligne du log.',
    'onboarding.trackAdd.l1':
      '<b>Choisissez le mode</b>Incrémental, Décompte ou Objectif. Le mode choisi devient celui par défaut.',
    'onboarding.trackAdd.l2':
      '<b>Cherchez</b>Objets et monstres dans la même recherche. Filtrez par catégorie, validez avec Entrée.',
    'onboarding.trackAdd.l3':
      "<b>Cible rapide</b>Chaque puce 10 / 50 / 100 / 500 / 1000 s'ajoute à la cible. Alt+clic retranche ce montant.",
    'onboarding.trackAdd.l4': "<b>Cible précise</b>Saisissez n'importe quelle valeur de 1 à 9 999.",
    'onboarding.trackAdd.m1':
      "<b>Résultats</b> Les entrées déjà suivies sont grisées. L'icône parchemin signale un objet qui a une recette.",
    'onboarding.trackModes.toc': 'Les trois modes',
    'onboarding.trackModes.title': 'Trois façons de compter',
    'onboarding.trackModes.lede':
      'Chaque tuile affiche son mode : un nombre seul, ou un compteur « x / cible » avec son icône.',
    'onboarding.trackModes.m1':
      '<b>Incrémental</b> Part de 0 et monte sans limite. Idéal pour mesurer une session de farm.',
    'onboarding.trackModes.m2':
      "<b>Décompte</b> Part de la cible et descend jusqu'à 0. À 0 : alerte « Compteur épuisé ! ».",
    'onboarding.trackModes.m3':
      "<b>Objectif</b> Part de 0 et monte jusqu'à la cible. Atteinte : alerte « Objectif atteint ! ».",
    'onboarding.trackModes.tip':
      'Le chargement initial du fichier ne compte jamais : seules les lignes écrites après la connexion font avancer vos compteurs.',
    'onboarding.trackManage.toc': 'Gérer ses tuiles',
    'onboarding.trackManage.title': 'Corrigez, remettez à zéro, rangez',
    'onboarding.trackManage.lede':
      'Un clic sur une tuile la déplie. Vous y trouvez le nom complet et les actions.',
    'onboarding.trackManage.r1': 'Une tuile dépliée',
    'onboarding.trackManage.a1':
      '<b>Valeur courante</b> : corrigez le compteur à la main. La cible, elle, est fixée à la création.',
    'onboarding.trackManage.a2':
      '<b>Remettre à zéro</b> : revient à 0, ou à la cible pour un décompte.',
    'onboarding.trackManage.a3': '<b>Retirer</b> : confirmation « Oui / Non ».',
    'onboarding.trackManage.a4': "Glissez-déposez une tuile pour changer l'ordre (sur ordinateur).",
    'onboarding.trackManage.r2': 'Nettoyage en série',
    'onboarding.trackManage.b1':
      '<b>Bouton −</b> : apparaît à partir de 3 entrées. Il active la sélection multiple.',
    'onboarding.trackManage.b2':
      '<b>Supprimer (n)</b> : retire la sélection. Sans sélection, le bouton devient « Supprimer tout ».',
    'onboarding.trackManage.b3': "Attention : la suppression en série n'a pas de confirmation.",
    'onboarding.recipe.toc': 'Recettes',
    'onboarding.recipe.title': 'Toute une recette en un clic',
    'onboarding.recipe.lede':
      'Pour un objet craftable, le suivi crée un décompte pour chaque ingrédient.',
    'onboarding.recipe.r1': 'Dans la recherche',
    'onboarding.recipe.a1':
      "<b>Icône parchemin</b> : ouvre la fenêtre de recette au lieu d'ajouter l'objet lui-même. Elle n'apparaît que pour un objet craftable.",
    'onboarding.recipe.r2': 'Quantité et ingrédients',
    'onboarding.recipe.b1': "<b>Quantité</b> : les ingrédients sont multipliés d'autant.",
    'onboarding.recipe.b2':
      '<b>Ingrédients</b> : un ingrédient qui a sa propre recette peut être remplacé par ses sous-ingrédients, en cascade.',
    'onboarding.recipe.b3':
      "<b>Valider</b> : crée des décomptes. Si un ingrédient est déjà suivi, sa cible s'additionne.",
    'onboarding.fightLive.toc': 'Combat en direct',
    'onboarding.fightLive.title': 'Qui tape le plus fort, en direct',
    'onboarding.fightLive.lede':
      "Le combat en cours s'affiche en tête de la carte Combats, alimenté ligne par ligne.",
    'onboarding.fightLive.l1':
      "<b>Cumulé / Tour</b>Le total du combat, ou le détail d'un tour. Naviguez avec ‹ › ou les flèches du clavier.",
    'onboarding.fightLive.l2':
      '<b>Dommage · Armure · Soin</b>Change la statistique affichée par les deux listes.',
    'onboarding.fightLive.l3':
      '<b>Ennemis</b>Avec leur total. Les homonymes sont numérotés #1, #2…',
    'onboarding.fightLive.l4':
      '<b>Alliés</b>La barre sous chaque nom montre sa part du total. Un clic déplie le détail par sort et par élément.',
    'onboarding.fightLive.tip':
      'Plusieurs comptes en combat en même temps ? Un onglet « Combat 1, Combat 2… » apparaît pour chacun.',
    'onboarding.fightViews.toc': 'Tour par tour & statistiques',
    'onboarding.fightViews.title': "Trois lectures d'un même combat",
    'onboarding.fightViews.m1':
      '<b>Détail par sort</b> Cliquez un combattant : chaque sort avec ses dégâts, coloré par élément.',
    'onboarding.fightViews.m2':
      '<b>Tour par tour</b> Le switch « Tour » isole un tour. Les flèches parcourent le combat.',
    'onboarding.fightViews.m3':
      "<b>Armure et soins</b> Les mêmes listes, pour l'armure donnée ou les PV rendus.",
    'onboarding.fightFix.toc': 'Corriger une attribution',
    'onboarding.fightFix.title': 'Le log se trompe ? Corrigez-le',
    'onboarding.fightFix.lede':
      'Le clic droit ouvre les corrections. Elles restent mémorisées pour la suite.',
    'onboarding.fightFix.r1': 'Clic droit sur un sort',
    'onboarding.fightFix.a1':
      'Réattribuez ce sort et ses dégâts à un autre combattant, allié ou ennemi. Disponible sur la statistique Dommage.',
    'onboarding.fightFix.r2': 'Clic droit sur un allié',
    'onboarding.fightFix.b1':
      'Choisissez sa classe et son sexe, en petites icônes ou en grands portraits.',
    'onboarding.fightFix.tip':
      "Deux autres gestes : <b>glisser un nom</b> d'une liste à l'autre pour corriger un allié classé en ennemi (combat en cours uniquement), et <b>clic droit sur un ennemi</b> pour l'ajouter au suivi.",
    'onboarding.fightHistory.toc': 'Historique des combats',
    'onboarding.fightHistory.title': 'Chaque combat, archivé et fouillable',
    'onboarding.fightHistory.lede':
      "Les 30 derniers combats restent en mémoire. Avec un compte, l'historique complet est conservé sans limite.",
    'onboarding.fightHistory.l1': '<b>Recherche</b>Filtrez par ennemi, allié ou objet de butin.',
    'onboarding.fightHistory.l2':
      '<b>Regrouper</b>Par Jour, par Origine (session ou compte, connecté) ou par Donjons & familles.',
    'onboarding.fightHistory.l3': "<b>Tout replier</b>Replie ou déplie tous les groupes d'un coup.",
    'onboarding.fightHistory.l4':
      "<b>Issue</b>Victoire, Défaite ou Interrompu. Les salles d'un donjon se regroupent derrière le boss.",
    'onboarding.fightHistory.m1':
      '<b>Un combat déplié</b> Mêmes switchs que le direct, butin triable par nom, quantité ou rareté (victoires seulement), XP par personnage.',
    'onboarding.fightHistory.m2':
      "<b>Connecté : trois regroupements</b> Le mode Origine sépare la session en cours de l'historique du compte.",
    'onboarding.ledger.toc': 'Achats, échanges, pacte',
    'onboarding.ledger.title': 'Vos kamas, suivis à la trace',
    'onboarding.ledger.lede':
      'Trois journaux automatiques, regroupés par jour, avec recherche et tri. Connecté : « Charger plus » remonte le temps par semaine, mois ou année.',
    'onboarding.ledger.m1':
      "<b>Achats</b> Une perte de kamas suivie d'un ramassage devient un achat. Les ventes HDV encaissées s'y ajoutent. Clic droit : « + Suivre » ou corriger l'objet.",
    'onboarding.ledger.m2':
      '<b>Échanges</b> Kamas et objets donnés ou reçus avec un autre joueur. Les échanges entre vos propres personnages sont ignorés.',
    'onboarding.ledger.m3':
      '<b>Pacte</b> Chaque extraction de pacte, horodatée avec la liste des objets récupérés.',
    'onboarding.recap.toc': 'Récap',
    'onboarding.recap.title': "Le bilan, de la session à l'année",
    'onboarding.recap.lede':
      'La carte Récap est repliée par défaut dans le menu. Un clic sur « Récap de session » la déploie.',
    'onboarding.recap.r1': 'Session',
    'onboarding.recap.a1':
      "XP, kamas nets (le détail s'affiche au survol), victoires-défaites, challenges, durée, puis XP par personnage et butin.",
    'onboarding.recap.r2': 'Jour, Mois, Année',
    'onboarding.recap.b1': '<b>Période</b> : avec un compte, agrège tout votre historique.',
    'onboarding.recap.b2': '<b>Navigation</b> : ‹ › ou le calendrier pour choisir la période.',
    'onboarding.recap.b3': '<b>Détail</b> : cumulé, par donjon et famille, ou par type.',
    'onboarding.chat.toc': 'Chat',
    'onboarding.chat.lede':
      'Les messages arrivent en direct. Le défilement se met en pause dès que vous remontez.',
    'onboarding.chat.l1': "<b>Canaux</b>Cliquez un canal pour l'afficher ou le masquer.",
    'onboarding.chat.l2':
      "<b>Recherche</b>Un mot + un canal (ou Global). La recherche porte sur le message et sur l'auteur.",
    'onboarding.chat.l3':
      "<b>Vos recherches</b>Un message qui correspond est surligné et déclenche un son. Rien n'est masqué.",
    'onboarding.chat.m1':
      '<b>Chat réduit</b> Réduit dans le menu, le chat affiche un compteur des messages qui correspondent à vos recherches.',
    'onboarding.alerts.toc': 'Alertes de butin',
    'onboarding.alerts.title': 'Ne ratez plus jamais un drop',
    'onboarding.alerts.lede': 'Un objet de votre liste tombe : son, message et confettis.',
    'onboarding.alerts.r1': "L'alerte",
    'onboarding.alerts.a1':
      "Elle se ferme seule après le délai choisi, ou reste affichée jusqu'à ce que vous la fermiez.",
    'onboarding.alerts.r2': 'Profil › Alertes sonores',
    'onboarding.alerts.b1': '<b>Tester</b> : rejoue le son sans attendre un vrai drop.',
    'onboarding.alerts.b2': '<b>Fermeture</b> : Auto (délai en secondes) ou Manuelle.',
    'onboarding.alerts.b3': "<b>Ajouter</b> : n'importe quel objet, en plus des 10 par défaut.",
    'onboarding.alerts.b4':
      "<b>Haut-parleur</b> : coupe le son de cet objet ; le message s'affiche quand même. La croix retire un objet ajouté.",
    'onboarding.identity.toc': 'Avatar & pseudo',
    'onboarding.identity.title': 'Votre avatar, votre pseudo',
    'onboarding.identity.lede': "Ils s'affichent dans l'en-tête et sur votre profil.",
    'onboarding.identity.l1': '<b>Pseudo</b>Crayon pour modifier, Entrée pour valider.',
    'onboarding.identity.l2':
      '<b>Galerie</b>Galerie MMO (portraits de classe) ou fan-arts Barbottine, Hoopyon, Papetona.',
    'onboarding.identity.l3':
      '<b>Mosaïque</b>Cliquez un portrait. Le survol indique la classe et le sexe.',
    'onboarding.layout.toc': 'Disposition du tableau de bord',
    'onboarding.layout.title': 'Un tableau de bord à votre main',
    'onboarding.layout.lede':
      "Profil › Personnalisation. Le schéma se met à jour à chaque réglage, et « Réinitialiser » revient à la disposition d'origine.",
    'onboarding.layout.m1': "<b>Position du menu</b> Gauche, droite, ou en bandeau sous l'en-tête.",
    'onboarding.layout.m2':
      '<b>Position des objectifs</b> Ligne en haut ou en bas, colonne à gauche ou à droite.',
    'onboarding.layout.m3':
      "<b>Regroupement de l'historique</b> Combats, Achats, Échanges, Pacte : chacun sa carte, ou regroupés en onglets (2 au minimum).",
    'onboarding.layout.m4':
      '<b>Composition</b> Répartition égale, ou une carte mise en avant avec les autres empilées à côté.',
    'onboarding.layout.m5': '<b>Exemple</b> Menu et objectifs à gauche.',
    'onboarding.layout.m6': '<b>Exemple</b> Répartition égale, objectifs en bas.',
    'onboarding.layout.tip':
      'Chaque carte a un bouton de réduction en haut à droite : elle passe dans le menu, un clic la rouvre.',
    'onboarding.themes.toc': 'Thèmes & accessibilité',
    'onboarding.themes.title': 'Cinq ambiances, trois profils de couleur',
    'onboarding.themes.lede': 'Profil › Accessibilité. Le thème et le mode daltonien se combinent.',
    'onboarding.themes.m1': '<b>Sombre</b>',
    'onboarding.themes.m2': '<b>Ardoise</b>',
    'onboarding.themes.m3': '<b>Parchemin</b>',
    'onboarding.themes.m4': '<b>Nordique</b>',
    'onboarding.themes.m5': '<b>Contraste élevé</b>',
    'onboarding.themes.m6':
      "<b>Mode daltonien</b> Protanopie/deutéranopie ou tritanopie : l'aperçu montre chaque couleur avant → après (victoire/défaite, éléments, raretés, canaux).",
    'onboarding.roster.toc': 'Personnages & comptes',
    'onboarding.roster.title': 'Déclarez vos personnages',
    'onboarding.roster.lede':
      "L'application vous reconnaît dans le log et ignore les échanges entre vos propres personnages.",
    'onboarding.roster.r1': 'Comptes et serveur',
    'onboarding.roster.a1': 'Plusieurs comptes possibles, chacun renommable (sauf « Principal »).',
    'onboarding.roster.a2':
      "Choisissez le serveur de chaque compte : il alimente le badge de l'en-tête.",
    'onboarding.roster.a3': 'Glissez-déposez les personnages pour changer leur ordre.',
    'onboarding.roster.r2': 'Ajouter un personnage',
    'onboarding.roster.b1':
      'Nom, classe et sexe. La classe ne se modifie plus après la création : supprimez puis recréez le personnage si besoin.',
    'onboarding.account.toc': 'Compte & synchronisation',
    'onboarding.account.title': 'Vos données, sur tous vos appareils',
    'onboarding.account.lede':
      'La connexion est facultative. Sans compte, tout reste dans ce navigateur.',
    'onboarding.account.r1': 'Invité',
    'onboarding.account.a1':
      'Connexion avec Discord ou Google, sans mot de passe. « Supprimer les données de cet appareil » repart de zéro.',
    'onboarding.account.r2': 'Connecté',
    'onboarding.account.b1': 'Appareils connectés : révoquez-en un ou tous.',
    'onboarding.account.b2':
      '« Synchroniser maintenant » et « Exporter (fichier) » : toutes vos données, historique serveur compris.',
    'onboarding.account.b3': 'Se déconnecter, ou supprimer le compte.',
    'onboarding.account.b4': "Le contenu du chat de jeu n'est jamais envoyé.",
    'onboarding.account.tip':
      'Sans compte aussi, <b>↓ Exporter</b> et <b>↑ Importer</b> (en haut du profil) sauvegardent vos réglages dans un fichier JSON.',
    'onboarding.bugReport.toc': 'Signaler un bug',
    'onboarding.bugReport.title': 'Un bug ? Envoyez-nous votre log',
    'onboarding.bugReport.lede':
      'Votre wakfu.log est anonymisé dans le navigateur avant de quitter votre ordinateur.',
    'onboarding.bugReport.r1': 'En haut du profil',
    'onboarding.bugReport.n1': '<b>↓ Exporter</b> vos réglages dans un fichier JSON.',
    'onboarding.bugReport.n2': '<b>↑ Importer</b> un fichier exporté.',
    'onboarding.bugReport.n3': "<b>Signaler un bug</b> ouvre la fenêtre d'anonymisation.",
    'onboarding.bugReport.r2': 'Anonymiser, puis envoyer',
    'onboarding.bugReport.n4':
      '<b>Choisissez wakfu.log</b> : la copie « wakfu-anonymous.log » se télécharge toute seule.',
    'onboarding.bugReport.n5': '<b>Bilan</b> : joueurs anonymisés, messages privés supprimés.',
    'onboarding.bugReport.b1':
      'Joignez le fichier à un e-mail décrivant le problème, envoyé à contact@wakfu-companion.com.',
    'onboarding.bugReport.tip':
      "Messages privés retirés ; pseudos, comptes, chat public, IP et chemins remplacés. Le fichier ne part que si vous l'envoyez vous-même.",
    'onboarding.mobile.toc': 'Sur mobile',
    'onboarding.mobile.title': 'Dans la poche aussi',
    'onboarding.mobile.lede': 'Sur un petit écran, le tableau de bord passe en onglets.',
    'onboarding.mobile.m1': '<b>Onglets</b> Suivi, Combats, Historique, Chat, Récap.',
    'onboarding.mobile.m2': '<b>Suivi</b> Mode et recherche toujours visibles.',
    'onboarding.mobile.m3': '<b>Menu ☰</b> Thème, langue, serveur, pas-à-pas, profil.',
    'onboarding.mobile.m4': '<b>Tous les onglets</b> Une feuille liste chaque carte.',
    'help.recap.title': 'Récap',
    'help.recap.body':
      "Résume votre activité : XP gagnée, kamas nets (le survol détaille combats, ventes HDV, achats et échanges), victoires-défaites, challenges réussis-échoués et durée, puis XP par personnage et butin.\n\nLa carte est repliée par défaut dans le menu du tableau de bord : un clic la déploie, son bouton de réduction la replie.\n\nSans compte, seule la session en cours (depuis la connexion du fichier) est disponible.\n\nConnecté à un compte, le switch Session/Jour/Mois/Année agrège tout votre historique sur la période choisie. Les flèches ‹ › passent à la période précédente ou suivante, le calendrier permet d'en choisir une directement. Le switch voisin affiche le détail cumulé, par donjon et famille de monstre, ou par type.",
    'help.profileIdentity.title': 'Profil > Identité',
    'help.profileIdentity.body':
      "Choisissez le pseudo et l'avatar affichés dans l'en-tête et sur votre profil.\n\nLe pseudo se modifie avec le crayon : Entrée valide, Échap annule.\n\nLa « Galerie MMO » propose le portrait de chaque classe, en version masculine et féminine. Les galeries fan-art (Barbottine, Hoopyon, Papetona) sont chargées depuis le site d'Ankama.\n\nCliquez un portrait pour le choisir ; le survol indique la classe et le sexe.",
    'help.profileLayout.title': 'Profil > Personnalisation',
    'help.profileLayout.body':
      "Organisez le tableau de bord : le schéma se met à jour à chaque réglage et « Réinitialiser » revient à la disposition d'origine.\n\nPosition du menu : rail vertical à gauche ou à droite, ou bandeau sous l'en-tête. Le menu liste les cartes réduites : un clic en rouvre une.\n\nPosition des objectifs (vos suivis) : ligne en haut ou en bas, colonne à gauche ou à droite.\n\nRegroupement de l'historique : Combats, Achats, Échanges et Pacte ont chacun leur carte, ou se regroupent en onglets dans une carte « Historique » (au moins deux cochés). Par défaut, Achats, Échanges et Pacte sont regroupés.\n\nComposition : répartition égale des cartes, ou une carte mise en avant avec les autres empilées à côté, du côté de votre choix.\n\nOrdre des blocs : glissez une carte du schéma sur une autre pour échanger leur place, ou utilisez les flèches qui apparaissent au survol.\n\nConnecté à un compte, cette disposition est synchronisée entre vos appareils. Sur mobile, les cartes deviennent des onglets.",

    'footer.copyright':
      "WAKFU MMORPG : © 2012-{{year}} Ankama Studio. Tous droits réservés. WAKFU et ANKAMA sont des marques ou des marques déposées d'Ankama en France et/ou dans d'autres pays.\nLe site WAKFU-COMPANION est un site non-officiel sans aucun lien avec Ankama.",
    'footer.notice': 'Mentions légales',
    'footer.privacy': 'Politique de confidentialité',
    'footer.terms': "Conditions d'utilisation",
    'footer.build.prefix': 'Build',
    'footer.build': '{{version}} • {{date}}',
    'footer.privacyCommitments.pill': 'Vie privée : nos engagements',
    'footer.privacyCommitments.title': 'Ce que Wakfu Companion fait de vos données',
    'footer.privacyCommitments.noTracker.title': 'Aucun traceur',
    'footer.privacyCommitments.noTracker.body':
      "Ni publicité, ni mesure d'audience : les seuls cookies servent au fonctionnement du site.",
    'footer.privacyCommitments.noAccount.title': 'Sans compte par défaut',
    'footer.privacyCommitments.noAccount.body':
      "Vos données restent dans votre navigateur. Le fichier wakfu.log n'est jamais envoyé.",
    'footer.privacyCommitments.export.title': 'Export en un clic',
    'footer.privacyCommitments.export.body':
      "Toutes vos données en un fichier, depuis l'onglet « Connexion » du profil.",
    'footer.privacyCommitments.erase.title': 'Suppression complète',
    'footer.privacyCommitments.erase.body': 'Votre compte et tout son historique, à tout moment.',
    'footer.privacyCommitments.readPolicy': 'Lire la politique de confidentialité ›',
    'update.available': 'Une nouvelle version est disponible.',
    'update.reload': 'Recharger',
    'update.dismiss': 'Plus tard',
    'overlay.announcement.badge': 'Nouveau',
    'overlay.announcement.title': "L'overlay est arrivé !",
    'overlay.announcement.text':
      'Vos dégâts, vos suivis, votre récap en direct et bien plus encore, par-dessus le jeu.',
    'overlay.announcement.availableOn': 'Disponible sur',
    'overlay.announcement.and': 'et',
    'overlay.announcement.action': 'Découvrir',
    'overlay.conflict.badge': 'Important',
    'overlay.conflict.title': 'wakfu.log lu en double : vos données sont faussées',
    'overlay.conflict.text':
      'Un overlay Wakfu Companion est appairé à votre compte, et ce site lit lui aussi votre <b>wakfu.log</b>. Chacun envoie alors les mêmes combats au serveur : ils sont comptés en double, ce qui fausse les données enregistrées sur votre compte, et donc celles affichées sur le site.',
    'overlay.conflict.solution':
      "L'overlay lit déjà le fichier pour vous : vous pouvez dès maintenant utiliser le site <b>sans wakfu.log</b>.",
    'overlay.conflict.step1':
      "Cliquez sur <b>⇄</b> à côté de <b>wakfu.log</b>, en haut de l'écran.",
    'overlay.conflict.step1Alt':
      'En-tête du site : wakfu.log suivi du bouton ⇄ (changer de fichier)',
    'overlay.conflict.step2':
      "Sur l'écran d'accueil, cliquez sur <b>Continuer sans fichier de log</b>.",
    'overlay.conflict.step2Alt': "Bouton « Continuer sans fichier de log » de l'écran d'accueil",
    'overlay.conflict.step3':
      "L'en-tête affiche alors <b>Overlay</b> : seul l'overlay lit le fichier.",
    'overlay.conflict.step3Alt': 'En-tête du site : Overlay à la place de wakfu.log',
    'overlay.conflict.action': 'Passer en mode overlay',
    'liveTrackingBlocked.badge': 'Important',
    'liveTrackingBlocked.title': 'Suivi en direct bloqué par Chrome',
    'liveTrackingBlocked.text':
      "Une mise à jour récente de Chrome empêche le site de relire <b>wakfu.log</b> en continu. Le contenu du fichier au moment où vous l'avez déposé a bien été chargé, mais les nouveaux combats n'apparaîtront pas d'eux-mêmes.",
    'liveTrackingBlocked.solution':
      "En attendant un correctif de Chrome, utilisez l'<b>overlay</b> pour le suivi en direct, ou glissez-déposez de nouveau <b>wakfu.log</b> pour charger ce qui s'y est ajouté.",
    'liveTrackingBlocked.action': "Utiliser l'overlay",
    'liveTrackingBlocked.actionVerb': 'Utiliser',
    'liveTrackingBlocked.collapse': 'Replier',
    'liveTrackingBlocked.expand': 'Déplier',
    'overlay.download.title': 'Overlay de bureau',
    'overlay.download.intro':
      'Une petite application à télécharger sur votre ordinateur, qui affiche le compteur de dégâts et votre suivi directement par-dessus le jeu, reliée à ce compte.',
    'overlay.download.unsupportedMac':
      "L'overlay ne fonctionne que sous Windows et Linux : il n'existe pas de version pour macOS.",
    'overlay.download.unsupportedOther':
      "L'overlay ne fonctionne que sous Windows et Linux, sur ordinateur : ouvrez cette page depuis le PC sur lequel vous jouez.",
    'overlay.download.platformLabel': 'Système',
    'overlay.download.platform.windows': 'Windows',
    'overlay.download.platform.linux': 'Linux',
    'overlay.download.windowsAction': 'Télécharger pour Windows',
    'overlay.download.windowsStep1':
      'Lancez wakfu-companion-overlay.exe, rien à installer ni à décompresser.',
    'overlay.download.windowsStep2':
      'Si Windows affiche « Windows a protégé votre ordinateur », cliquez sur « Informations complémentaires » puis « Exécuter quand même ».',
    'overlay.download.pairStep':
      "Au premier lancement, l'overlay affiche un code : confirmez-le sur ce site pour le relier à votre compte.",
    'overlay.download.linuxCommandLabel':
      'Installation en une commande, à coller dans un terminal :',
    'overlay.download.copy': 'Copier',
    'overlay.download.copied': 'Copié !',
    'overlay.download.copyTooltip': 'Copier la commande',
    'overlay.download.linuxStep1':
      "Le script télécharge la dernière version, vérifie son intégrité, l'installe dans ~/.local/bin et l'ajoute au menu des applications, sans droits administrateur.",
    'overlay.download.linuxStep2':
      "L'overlay se lance ensuite tout seul ; plus tard, retrouvez-le dans le menu des applications (« Wakfu Companion Overlay »).",
    'overlay.download.linuxScriptAction': "Télécharger le script d'installation",
    'overlay.download.linuxScriptTooltip':
      'Le même script que la commande ci-dessus, à lancer avec : sh install-wakfu-companion-overlay.sh',
    'overlay.download.linuxBinaryAction': 'Binaire seul',
    'overlay.download.linuxBinaryTooltip':
      "Le programme sans installation : rendez-le exécutable (chmod +x wakfu-companion-overlay, ou Propriétés → Autoriser l'exécution) puis lancez-le.",
    'overlay.download.size': '{{n}} Mo',
    'overlay.download.version': 'Version {{version}}',
    'overlay.download.versionDated': 'Version {{version}} du {{date}}',
    'overlay.download.versionUnavailable': 'Numéro de version indisponible pour le moment',
    'overlay.download.notes': 'nouveautés',
    'overlay.download.autoUpdate': "L'overlay se met ensuite à jour seul.",
    'auth.login.panelTitle': 'Connectez-vous',
    'auth.login.panelTitleConnected': 'Connexion',
    'auth.login.intro':
      'Connectez-vous avec Discord ou Google pour retrouver vos réglages, vos personnages et votre suivi sur tous vos appareils.',
    'auth.login.discord': 'Discord',
    'auth.login.google': 'Google',
    'auth.login.introConnected':
      'Vous êtes connecté avec {{provider}}. Vos réglages, vos personnages et votre suivi vous suivent sur tous vos appareils.',
    'auth.login.linked': 'Lié',
    'auth.login.consent': 'En vous connectant, vous acceptez les {{terms}} et la {{privacy}}.',
    'auth.login.consentTerms': "conditions d'utilisation",
    'auth.login.consentPrivacy': 'politique de confidentialité',
    'auth.login.guestNote':
      "La connexion est facultative : sans compte, l'application fonctionne exactement de la même façon et toutes vos données restent dans ce navigateur.",

    'auth.error.cancelled': 'Connexion annulée.',
    'auth.error.state':
      'La demande de connexion a expiré ou n’a pas pu être vérifiée. Merci de réessayer.',
    'auth.error.rateLimited': 'Trop de tentatives de connexion. Réessayez dans quelques minutes.',
    'auth.error.emailTakenDiscord':
      'Cette adresse e-mail est déjà utilisée par un compte créé avec Discord. Connectez-vous avec Discord.',
    'auth.error.emailTakenGoogle':
      'Cette adresse e-mail est déjà utilisée par un compte créé avec Google. Connectez-vous avec Google.',
    'auth.error.emailTaken':
      'Cette adresse e-mail est déjà utilisée par un compte créé avec un autre fournisseur.',
    'auth.error.generic': 'La connexion a échoué. Merci de réessayer.',
    'auth.error.sync': 'La synchronisation des données a échoué. Réessayez plus tard.',
    'auth.error.logoutUnsynced':
      "Certaines modifications n'ont pas encore atteint votre compte : effacer les données de cet appareil maintenant les perdrait. Réessayez une fois la synchronisation revenue, ou déconnectez-vous sans effacer.",

    'auth.account.identity': 'Identité',
    'auth.account.deviceTitle': 'Cet appareil',
    'auth.account.name': 'Nom affiché',
    'auth.account.noName': 'Non renseigné',
    'auth.account.email': 'E-mail',
    'auth.account.noEmail': 'Non communiqué',
    'auth.account.providers': 'Connexions liées',
    'auth.account.singleProviderHint':
      'Un compte n’utilise qu’un seul fournisseur : reconnectez-vous toujours avec celui ci-dessus.',
    'auth.account.sessions': 'Appareils connectés',
    'auth.account.sessionsCountOne': '{{count}} appareil',
    'auth.account.sessionsCountMany': '{{count}} appareils',
    'auth.account.refresh': 'Actualiser',
    'auth.account.sessionsLoading': 'Chargement…',
    'auth.account.sessionsEmpty': 'Aucune session active.',
    'auth.account.currentSession': 'cet appareil',
    'auth.account.lastUsed': 'Dernière activité : {{date}}',
    'auth.account.revoke': 'Déconnecter cet appareil',
    'auth.account.revokeAll': 'Déconnecter tous les appareils',
    'auth.account.unknownDevice': 'Appareil inconnu',
    'auth.account.data': 'Mes données',
    'auth.account.dataText':
      'Vos réglages, personnages, suivi et recherches de chat peuvent être sauvegardés sur votre compte. Le contenu du chat de jeu, lui, ne quitte jamais cet appareil.',
    'auth.account.export': 'Exporter (fichier)',
    'auth.account.exporting': 'Préparation de l’export…',
    'auth.account.exportTooltip':
      'Télécharge un fichier JSON avec la configuration de cet appareil et, si vous êtes connecté, tout ce que votre compte contient sur nos serveurs : identité, sessions, historique complet.',
    'auth.account.exportFailed':
      'L’export a échoué (connexion au serveur impossible). Aucun fichier n’a été produit : réessayez.',
    'auth.account.syncNow': 'Synchroniser maintenant',
    'auth.sync.idle': 'Configuration à jour sur le compte',
    'auth.sync.pending': 'Modifications en attente d’envoi',
    'auth.sync.syncing': 'Synchronisation en cours…',
    'auth.sync.error':
      'Synchronisation impossible pour l’instant — vos données restent enregistrées sur cet appareil',
    'auth.sync.lastSynced': 'dernière synchronisation à {{date}}',
    'auth.sync.historyQuota':
      "L'historique n'est plus envoyé : votre compte a atteint sa limite de combats enregistrés. Rien n'est perdu — les nouveaux éléments restent en attente sur cet appareil.",
    'auth.account.danger': 'Compte',
    'auth.account.logout': 'Se déconnecter',
    'auth.account.delete': 'Supprimer mon compte',
    'auth.account.deleteConfirm': 'Supprimer définitivement le compte ?',
    'auth.account.logoutConfirm': 'Se déconnecter de ce navigateur ?',
    'auth.account.logoutWipeConfirm': 'Se déconnecter et effacer les données de ce navigateur ?',
    'auth.account.revokeConfirm': 'Déconnecter cet appareil ?',
    'auth.account.revokeAllConfirm': 'Déconnecter tous les appareils, y compris celui-ci ?',
    'auth.account.wipeLocal': 'Supprimer les données de cet appareil',
    'auth.account.wipeLocalConfirm': 'Effacer toutes les données de cet appareil ?',
    'auth.account.wipeLocalHint':
      "Réglages, personnages, suivi, historique local, filtres de chat et fichier mémorisé : l'application repart de zéro sur cet appareil. Sans effet sur un éventuel compte.",
    'auth.account.logoutWipeLocal':
      'À la déconnexion, effacer mes données de compte de ce navigateur (profil, personnages, suivi, filtres de chat, disposition)',
    'auth.account.logoutWipeLocalHint':
      "Utile sur un ordinateur partagé. Par défaut, ces données restent sur cet appareil après la déconnexion et l'application continue de fonctionner en mode invité. Elles restent sur votre compte et reviennent à la prochaine connexion.",
    'auth.account.deleteLocalToo':
      'Effacer aussi les données de cet appareil (réglages, personnages, suivi, historique local, fichier mémorisé)',
    'auth.account.deleteHint':
      "La suppression efface définitivement le compte et toutes les données associées côté serveur. Les données de ce navigateur, elles, sont conservées — sauf si vous activez l'option ci-dessus, auquel cas l'application repart de zéro sur cet appareil.",

    'auth.migration.title': 'Vos données',
    'auth.migration.uploadText':
      'Voulez-vous sauvegarder les données de ce navigateur sur votre compte ?',
    'auth.migration.uploadAction': 'Sauvegarder sur le compte',
    'auth.migration.later': 'Plus tard',
    'auth.migration.downloadText':
      'Votre compte contient des données enregistrées. Voulez-vous les récupérer sur cet appareil ?',
    'auth.migration.downloadAction': 'Récupérer sur cet appareil',
    'auth.migration.conflictText':
      'Ce navigateur et votre compte contiennent chacun des données. Laquelle des deux souhaitez-vous garder ? L’autre sera remplacée.',
    'auth.migration.conflictHint':
      'Aucune fusion automatique n’est faite : exportez d’abord vos données en fichier si vous voulez garder une copie des deux.',
    'auth.migration.keepLocal': 'Garder celles de ce navigateur',
    'auth.migration.keepRemote': 'Garder celles du compte',
    'auth.migration.remoteUpdatedAt': 'Données du compte enregistrées le {{date}}.',

    'legal.notice.title': 'Mentions légales',
    'legal.notice.body':
      "Dernière mise à jour : 20 septembre 2026\n\n## 1. Éditeur\n\nOumbra, développeur indépendant — projet personnel à but non lucratif. Contact : contact@wakfu-companion.com\n\n## 2. Hébergement\n\nL'application et son interface de programmation sont hébergées par Cloudflare, Inc. (101 Townsend Street, San Francisco, CA 94107, États-Unis). Les données de compte sont stockées dans une base PostgreSQL gérée par Databricks, Inc., exploitant du service Neon (160 Spear Street, Suite 1300, San Francisco, CA 94105, États-Unis), sur des serveurs situés au Royaume-Uni (région de Londres), pays reconnu par la Commission européenne comme assurant un niveau de protection adéquat (décision d'adéquation du 21 décembre 2025, valable jusqu'en 2031). Ces prestataires peuvent journaliser des informations techniques standard (adresse IP, user-agent) selon leurs propres politiques.\n\n## 3. Propriété intellectuelle\n\n« Wakfu » et l'ensemble des éléments du jeu (noms, images, univers) sont la propriété d'Ankama Games. Wakfu Companion n'est ni édité, ni hébergé, ni approuvé par Ankama et n'entretient aucun lien avec cette société. Les icônes d'objets et de monstres affichées proviennent de projets communautaires tiers (voir wakassets) et des serveurs officiels du jeu, utilisées à titre purement illustratif et non commercial. L'overlay de bureau embarque en outre des éléments d'interface, des icônes de sorts et des portraits de classe issus du jeu, qui restent la propriété d'Ankama Games et ne servent qu'à reproduire l'apparence du jeu par-dessus sa fenêtre. Tout contenu appartenant à Ankama est retiré sur simple demande de sa part, adressée à l'adresse de contact ci-dessous.\n\n## 4. Code source\n\nCe projet est disponible sur GitHub à l'adresse github.com/oumbra/wakfu-companion.\n\n## 5. Contact\n\nPour toute question relative à ces mentions légales, écrivez à contact@wakfu-companion.com ou ouvrez une issue sur le dépôt GitHub.",
    'privacy.notice.title': 'Politique de confidentialité',
    'privacy.notice.body':
      "Dernière mise à jour : 28 novembre 2026\n\n## 1. Données personnelles\n\nWakfu Companion s'utilise <b>sans compte</b> (mode par défaut) ou <b>avec un compte</b>, au choix. Sans compte, aucune donnée personnelle n'est conservée par nous : tout reste dans votre navigateur, à l'exception des journaux techniques standard (adresse IP, user-agent) que nos hébergeurs peuvent générer pour toute requête, comme pour n'importe quel site web (voir « Hébergement » ci-dessous), et du comptage anti-abus décrit au point 1.2 (empreinte pseudonymisée de votre adresse IP, quelques minutes), qui concerne tout visiteur. Avec un compte, les données décrites au point 1.2 sont en plus conservées sur nos serveurs. Wakfu Companion existe aussi sous la forme d'un overlay de bureau (application native pour Windows et Linux, code source public sur github.com/Oumbra/wakfu-companion-overlay) qui lit le même fichier wakfu.log et alimente le même compte : ce qu'il fait de particulier est décrit au point 1.4.\n\nLe contenu du chat de jeu n'est <b>jamais</b> envoyé à nos serveurs, connecté ou non : il contient des messages d'autres joueurs qui n'ont donné aucun consentement. De même, le fichier wakfu.log lui-même n'est jamais téléversé.\n\n## 1.1 Mode invité (par défaut)\n\nVos réglages, personnages déclarés, historique de combats, liste de suivi et référence au fichier wakfu.log sélectionné sont conservés uniquement dans le stockage local de votre navigateur (localStorage / IndexedDB). Ces données ne quittent jamais votre appareil.\nL'application lit votre fichier wakfu.log localement, via l'API File System Access de votre navigateur, pour en extraire kamas, XP, combats et chat. Ce traitement est intégralement local : le contenu du fichier n'est jamais envoyé où que ce soit.\n\n## 1.2 Mode connecté\n\nSi vous choisissez de créer un compte, la connexion se fait exclusivement via Discord ou Google : nous ne gérons, ne recevons et ne stockons aucun mot de passe. Sont alors conservés sur nos serveurs : votre adresse e-mail vérifiée et votre nom affiché transmis par le fournisseur, l'identifiant de compte chez ce fournisseur, la date de vos sessions et le navigateur/système utilisé, votre historique de combats, achats, échanges et extractions de pacte (sans limite, contrairement au mode invité — un combat étant enregistré avec le nom, la classe et les dégâts, soins et sorts de chaque participant, alliés compris, donc potentiellement d'autres joueurs), ainsi que vos données de configuration (profil, personnages, liste de suivi, filtres de recherche du chat, corrections manuelles d'attribution de dégâts et d'objets, préférences d'affichage), synchronisées automatiquement avec votre compte tant que vous restez connecté. S'y ajoute un indicateur « historique récupéré par l'overlay : oui/non », posé quand l'overlay de bureau (point 1.4) confirme avoir récupéré l'intégralité de votre historique en ligne : il sert uniquement à prévenir par e-mail, avant l'arrêt du service en ligne, les comptes qui n'ont pas encore récupéré leur historique, et disparaît avec le compte. Un échange enregistré dans l'historique porte le nom du personnage avec qui vous avez échangé, comme tout registre de transaction ; vos filtres de chat, que vous créez vous-même, peuvent de la même façon contenir le pseudo d'un joueur si vous choisissez de suivre ses messages en particulier — jamais le contenu des messages eux-mêmes, qui n'est pour rappel jamais transmis (voir point 1) ; et vos corrections manuelles d'attribution (réattribuer un dégât ou un objet à un autre personnage) portent le nom du personnage concerné, qui peut être celui d'un autre joueur. Trois cookies strictement nécessaires sont alors déposés — celui qui vous maintient connecté, un cookie anti-CSRF et un cookie temporaire le temps de la redirection vers Discord ou Google — décrits, avec le cookie commun à tous les visiteurs, au point 2.1. Pour empêcher les tentatives de connexion automatisées et l'aspiration de notre référentiel par des automates, nos serveurs comptent par ailleurs, par adresse IP, les requêtes reçues sur les pages de connexion et sur l'émission du jeton d'application (point 2.1 — tout visiteur, environ une fois toutes les 12 heures) : seule une empreinte pseudonymisée de l'adresse (condensé à clé secrète, non réversible) est enregistrée dans notre base le temps d'une fenêtre de 10 minutes, jamais rattachée à votre compte ni utilisée à d'autres fins. Pour la même raison, les écritures d'historique, la consultation des statistiques, l'enregistrement des réglages et la confirmation de récupération de l'historique par l'overlay sont aussi comptés par compte (identifiant du compte, sans l'adresse IP), dans la même table et pour la même fenêtre de 10 minutes.\n\n## 1.3 Bases légales\n\nLe traitement des données du mode connecté repose sur deux fondements distincts (article 6 du RGPD) : l'exécution du contrat qui vous lie à nous dès la création d'un compte, pour tout ce que vous nous demandez explicitement de conserver (profil, personnages, liste de suivi, historique, filtres de chat) ; et notre intérêt légitime à assurer la sécurité et le bon fonctionnement du service, pour les données techniques de connexion (date des sessions, navigateur/système, pays et navigateur/système d'une demande d'appairage de l'overlay, et le comptage temporaire par adresse IP et par compte décrit au point 1.2) — nécessaires pour détecter un usage abusif, diagnostiquer un incident, et vous permettre de reconnaître et de révoquer un appareil connecté à votre compte. Ces mêmes fondements s'appliquent à l'overlay de bureau (point 1.4), qui n'est qu'un autre moyen d'alimenter votre compte.\nLes noms des autres joueurs qui figurent dans votre historique (participants à un combat, partenaire d'un échange) ou dans vos filtres de chat et corrections d'attribution sont traités sur le fondement de notre intérêt légitime (article 6.1.f du RGPD) : vous restituer un historique fidèle, comme tout registre de partie ou de transaction. Cet intérêt est mis en balance avec le leur : il s'agit de pseudonymes de jeu déjà visibles de tous les joueurs présents, sans message de chat ni aucune autre donnée les concernant, conservés uniquement dans l'historique du compte qui les a rencontrés, accessibles à son seul titulaire et jamais rendus publics. Tout joueur peut demander le retrait de son pseudonyme en nous écrivant à contact@wakfu-companion.com (voir point 6). Le pseudonyme retiré est alors remplacé dans tous les historiques et conservé, seul, dans une liste d'opposition, pour qu'aucune synchronisation ultérieure ne le fasse réapparaître.\n\n## 1.4 Overlay de bureau\n\nL'overlay de bureau est une application à installer sur votre ordinateur, distincte du site, qui lit le même fichier wakfu.log avec le même analyseur. Seul ce fichier est lu, sur votre ordinateur ; comme pour le site, le contenu du chat n'est jamais envoyé ni écrit sur disque, et le fichier lui-même n'est jamais téléversé. L'overlay ne connaît ni votre adresse e-mail, ni votre mot de passe : il se lie à votre compte par un code d'appairage à usage unique, valable 5 minutes, que vous confirmez sur le site, puis conserve un jeton de session dans le trousseau de votre système (Gestionnaire d'identifiants sous Windows, Secret Service sous Linux) ou, à défaut, dans un fichier local. Pour vous aider à repérer une demande qui ne viendrait pas de vous, nos serveurs conservent, le temps de cette demande, le pays déduit par notre hébergeur Cloudflare (jamais l'adresse IP) et le navigateur/système, tronqué, de l'appareil qui l'a émise : ils sont affichés sur la page de confirmation, puis effacés à l'expiration de la demande (au plus tard lors de la purge quotidienne). Ce jeton a la même durée de vie que le cookie du site : 30 jours glissants, dans la limite de 180 jours après l'appairage, même renouvelé (voir point 5) ; l'overlay peut le renouveler de lui-même en cours de route (un jeton neuf remplace l'ancien, sans nouvel appairage). Cet appareil apparaît parmi vos sessions actives sur l'onglet « Connexion » du profil et peut y être révoqué à tout moment.\nTant qu'aucun compte n'est appairé, rien ne quitte votre ordinateur. Une fois appairé, l'overlay envoie à nos serveurs ce que le site enregistrerait à votre place en mode connecté (voir 1.2) : vos combats — avec le nom, la classe et les dégâts, soins et sorts de chaque participant, alliés compris, donc potentiellement d'autres joueurs —, vos achats, vos échanges (avec le nom du partenaire), vos extractions de pacte, vos personnages, vos réglages d'alerte et vos filtres de recherche du chat, ainsi que vos compteurs de suivi. Aucune télémétrie ni rapport de plantage n'est envoyé.\nUne option de notification de tour (Windows uniquement, désactivée par défaut) capture l'image de la fenêtre du jeu pendant vos combats pour y reconnaître le nom de votre personnage par comparaison d'images, localement et sans reconnaissance de texte : ces captures ne sont jamais envoyées ; seule une petite image du nom de vos personnages est conservée sur votre ordinateur, tant que vous ne la supprimez pas.\nL'overlay conserve sur votre ordinateur (sous %APPDATA% sous Windows, ~/.config et ~/.local/share sous Linux) sa configuration (dont le chemin du fichier wakfu.log), le jeton de session, les combats en cours (effacés à la fin du combat, ou au lancement suivant s'ils datent de plus de 24 h), les données en attente d'envoi si le serveur est injoignable, ses caches de référentiel et d'icônes, et un journal technique conservé 14 jours, jamais transmis, qui ne contient ni nom de personnage, ni nom d'autre joueur, ni contenu de chat (sauf si vous activez vous-même le « journal détaillé » pour diagnostiquer un problème : il reçoit alors le nom de vos personnages et le chemin du fichier, sans être envoyé pour autant). Se déconnecter efface le jeton — sur votre ordinateur comme sur nos serveurs, où la session est supprimée —, les combats en cours, les compteurs de suivi, l'image des noms et le contenu du journal ; le bouton « Supprimer les données locales » (onglet Paramètres, section « Compte », accessible aussi depuis l'écran de connexion) efface tout le reste et ferme l'overlay.\nL'overlay contacte un seul service tiers, depuis votre ordinateur : GitHub (github.com), à chaque lancement, pour vérifier s'il existe une nouvelle version — sans transmettre d'identifiant ni de numéro de version. GitHub reçoit alors votre adresse IP, comme tout site consulté. Les icônes d'objets, de monstres et de sorts affichées sont servies par nos serveurs, qui les relaient depuis le projet communautaire wakassets : ce projet ne voit ni votre adresse IP ni la liste des icônes que vous demandez. L'overlay ne contacte jamais les serveurs du jeu.\n\n## 1.5 Messages envoyés par e-mail\n\nSi vous nous écrivez (question, exercice de vos droits, rapport de bug), nous recevons votre adresse e-mail et le contenu de votre message, pièces jointes comprises. Ils servent uniquement à vous répondre et à corriger le problème signalé, sur le fondement de notre intérêt légitime à assurer le support et le bon fonctionnement du service (article 6.1.f du RGPD), et sont supprimés au plus tard 12 mois après la résolution de votre demande. Le fichier wakfu.log joint à un rapport de bug est anonymisé dans votre navigateur avant son téléchargement (bouton « Signaler un bug » du profil) : messages privés supprimés, pseudonymes, identifiants et données techniques remplacés — rien n'est envoyé tant que vous ne l'envoyez pas vous-même.\n\n## 2. Services tiers\n\nLes icônes d'objets, de monstres et de types issues du projet communautaire wakassets sont servies par nos serveurs, qui les relaient : ce projet ne voit ni votre adresse IP ni la liste des icônes que vous consultez. Seules les galeries d'avatars officiels proposées sur la page profil, pour illustrer vos personnages, sont encore chargées directement par votre navigateur depuis static.ankama.com (sans lui transmettre la page d'origine) : votre navigateur communique alors directement avec ce serveur, qui reçoit votre adresse IP comme pour n'importe quelle image chargée sur le web, selon ses propres règles de confidentialité. L'overlay de bureau, lui, reçoit toutes ses icônes de nos serveurs et n'interroge que GitHub, à chaque lancement, pour ses mises à jour (voir 1.4). Si vous vous connectez, Discord ou Google traite votre demande selon sa propre politique de confidentialité. Enfin, pour réserver notre référentiel de données de jeu au site et à l'overlay, le site vérifie au plus une fois toutes les 12 heures que la requête vient d'un navigateur et non d'un automate, via Cloudflare Turnstile, un service de notre hébergeur Cloudflare : il analyse des signaux techniques de votre navigateur, sans test à résoudre dans la plupart des cas et sans cookie (il conserve seulement, dans le stockage local de son propre domaine, un jeton technique de vérification), selon la politique de confidentialité de Cloudflare ; nos serveurs posent ensuite un cookie technique strictement nécessaire (wc_app, 12 heures, sans donnée personnelle) qui vous évite de repasser cette vérification.\n\n## 2.1 Cookies\n\nLe site dépose au plus quatre cookies, tous strictement nécessaires au fonctionnement du service (techniques, non publicitaires, sans traçage ni donnée personnelle), ce qui les dispense de consentement : wc_app (12 heures, tout visiteur) atteste que la vérification Turnstile décrite ci-dessus a été passée ; __Host-wc_session (30 jours glissants, prolongés à chaque utilisation, au plus tard 180 jours après la connexion) vous maintient connecté ; __Host-wc_csrf (même durée) empêche un autre site d'agir en votre nom ; __Host-wc_oauth_state (10 minutes) lie la redirection vers Discord ou Google à votre navigateur. Les deux cookies de connexion peuvent être révoqués à tout moment depuis l'onglet « Connexion » du profil (voir aussi le point 5 pour les durées).\n\n## 3. Hébergement\n\nL'application et son interface de programmation sont hébergées par Cloudflare, Inc. (101 Townsend Street, San Francisco, CA 94107, États-Unis). Les données de compte sont stockées dans une base PostgreSQL gérée par Databricks, Inc., exploitant du service Neon (160 Spear Street, Suite 1300, San Francisco, CA 94105, États-Unis), sur des serveurs situés au Royaume-Uni (région de Londres), pays reconnu par la Commission européenne comme assurant un niveau de protection adéquat (décision d'adéquation du 21 décembre 2025, valable jusqu'en 2031). Ces prestataires peuvent journaliser des informations techniques standard (adresse IP, user-agent) selon leurs propres politiques.\n\n## 4. Transferts hors Union européenne\n\nLes données de compte sont stockées au Royaume-Uni (voir « Hébergement » ci-dessus), pays couvert par une décision d'adéquation de la Commission européenne (21 décembre 2025, valable jusqu'en 2031) qui autorise ce transfert sans garantie supplémentaire ; plusieurs de nos prestataires sont par ailleurs des sociétés basées aux États-Unis, ce qui implique un accès administratif possible depuis ce pays. Cloudflare, Inc., Discord, Inc. et Google LLC sont chacune certifiées dans le cadre du Data Privacy Framework UE-États-Unis, un mécanisme reconnu par la Commission européenne comme offrant un niveau de protection adéquat ; Databricks, Inc. (opérateur du service Neon) encadre ces transferts par des clauses contractuelles types. GitHub, Inc., société américaine, ne reçoit de l'overlay de bureau que votre adresse IP (vérification des mises à jour, voir 1.4), selon sa propre politique de confidentialité.\n\n## 5. Durées de conservation\n\nSans compte, vos données restent dans votre navigateur jusqu'à ce que vous les effaciez vous-même (bouton « Supprimer les données de cet appareil » de l'onglet « Connexion » du profil, ou vidage du stockage du navigateur) — ou, pour l'overlay de bureau, sur votre ordinateur, avec les durées propres à chaque fichier décrites au point 1.4 : nous n'en détenons aucune copie et ne pouvons donc rien conserver ni supprimer à votre place.\n\nAvec un compte, vos données de configuration, votre historique et vos informations de session (date, navigateur/système, appareils appairés via l'overlay) sont conservées tant que votre compte est actif. Un compte sans aucune activité pendant <b>12 mois consécutifs</b> (aucune connexion au site, aucune utilisation de l'overlay appairé) est <b>supprimé automatiquement</b>, avec l'ensemble de ces données, exactement comme si vous l'aviez supprimé vous-même. Nous n'envoyons pas de courriel d'avertissement : ce délai est la seule information, et il suffit de vous connecter pour le remettre à zéro. Pour les comptes existant à la date de la présente politique, le délai court à compter de cette date. Le cookie de connexion du site et le jeton de session de l'overlay de bureau (voir 1.2 et 1.4) expirent tous deux automatiquement au bout de 30 jours glissants, prolongés à chaque utilisation, et au plus tard 180 jours après la connexion ou l'appairage initial. Les informations d'une demande d'appairage de l'overlay (pays, navigateur/système, voir 1.4) sont effacées à l'expiration de la demande, 5 minutes après, et au plus tard lors de la purge quotidienne. Une session expirée, ou que vous avez révoquée, disparaît aussitôt de l'onglet « Connexion » du profil et sa trace (date, navigateur/système) est effacée de nos serveurs 30 jours plus tard. Le comptage anti-abus par adresse IP et par compte (point 1.2) est effacé au bout d'une fenêtre de 10 minutes. Le volume total de votre historique, un simple nombre d'octets qui sert à plafonner l'espace occupé par chaque compte, est conservé tant que le compte existe. Dans tous les cas, supprimer votre compte (onglet « Connexion » du profil) efface immédiatement et sans délai l'ensemble de ces données, comme décrit ci-dessous.\nPar défaut, se déconnecter n'efface pas la copie de vos données de configuration que ce navigateur conserve en local — contrairement à l'overlay de bureau, qui efface la sienne à la déconnexion (voir 1.4). Sur un ordinateur partagé, activez avant de vous déconnecter l'option « À la déconnexion, effacer mes données de compte de ce navigateur » de l'onglet « Connexion » du profil, ou utilisez ensuite le bouton « Supprimer les données de cet appareil », proposé sur cette même page dès que vous êtes déconnecté.\n\n## 6. Vos droits\n\nLe RGPD vous accorde plusieurs droits sur vos données personnelles, exerçables à tout moment en nous écrivant à contact@wakfu-companion.com ou, quand c'est possible, directement depuis l'application.\n<b>Droit d'accès</b> : obtenir une copie des données vous concernant. Le bouton « Exporter » de l'onglet « Connexion » du profil télécharge immédiatement, en un seul fichier, l'ensemble de ce que nous détenons : vos données de configuration (profil, personnages, liste de suivi, filtres de chat, corrections d'attribution, préférences d'affichage), votre adresse e-mail et votre nom affiché, vos identifiants chez Discord ou Google, vos sessions (y compris celles révoquées ou expirées dont la trace n'est pas encore effacée), et l'intégralité de votre historique de combats, achats, échanges et extractions de pacte. Vous pouvez aussi nous écrire à contact@wakfu-companion.com : nous vous répondrons dans le délai d'un mois prévu par le RGPD.\n<b>Droit de rectification</b> : corriger une donnée inexacte — directement depuis votre profil pour vos données de configuration, ou en nous écrivant pour le reste.\n<b>Droit à l'effacement</b> : supprimer votre compte et l'ensemble des données associées — bouton « Supprimer mon compte » de l'onglet « Connexion » du profil.\n<b>Droit à la portabilité</b> : récupérer vos données dans un format réutilisable — le fichier JSON produit par le bouton « Exporter » contient toutes les données citées ci-dessus dans un format structuré, couramment utilisé et lisible par machine.\n<b>Droit à la limitation du traitement</b> et <b>droit d'opposition</b> : écrivez-nous pour demander la limitation d'un traitement ou vous y opposer ; nous répondrons au cas par cas selon la nature de la demande.\n\nSans compte, nous ne détenons aucune donnée personnelle vous concernant : vous restez seul maître des données stockées localement, effaçables à tout moment via le bouton « Supprimer les données de cet appareil » de l'onglet « Connexion » du profil (proposé aussi, en option, à la suppression d'un compte) ou en vidant le stockage de votre navigateur et, pour l'overlay de bureau, via le bouton « Supprimer les données locales » (voir 1.4).\n\n## 7. Questions et réclamations\n\nPour toute question relative à cette politique de confidentialité, écrivez à contact@wakfu-companion.com ou ouvrez une issue sur le dépôt GitHub github.com/oumbra/wakfu-companion. Vous disposez également du droit d'introduire une réclamation auprès de la Commission nationale de l'informatique et des libertés (CNIL), l'autorité de contrôle française, sur www.cnil.fr.",

    'terms.notice.title': "Conditions générales d'utilisation",
    'terms.notice.body':
      "Dernière mise à jour : 23 septembre 2026\n\n## 1. Objet\n\nLes présentes conditions générales d'utilisation (CGU) régissent l'usage de Wakfu Companion, une application web gratuite, développée à titre personnel et non lucratif, sans lien avec Ankama, ainsi que de son overlay de bureau (application native pour Windows et Linux, publiée sous licence MIT sur github.com/Oumbra/wakfu-companion-overlay, ci-après « l'overlay »), qui se lie au même compte. En utilisant l'application ou l'overlay, vous acceptez les présentes CGU ainsi que la politique de confidentialité.\n\n## 2. Description du service et position vis-à-vis d'Ankama\n\nWakfu Companion est un outil strictement passif : il lit en local, via l'API File System Access de votre navigateur, le fichier texte (wakfu.log) que le client officiel du jeu écrit déjà sur votre disque, sans jamais s'y connecter, le modifier, ni interagir avec le client de jeu d'une quelconque façon. Aucune action de jeu n'est déclenchée ni assistée par l'application ; aucun bot, macro ou automatisation n'y est intégré.\n\nL'overlay lit le même fichier wakfu.log, sur votre ordinateur, et affiche ce qu'il en tire par-dessus la fenêtre du jeu. Comme l'application, il ne se connecte jamais aux serveurs d'Ankama, ne lit pas la mémoire du client, ne modifie aucun de ses fichiers et ne joue jamais à votre place. Deux fonctions optionnelles vont toutefois plus loin que la seule lecture du fichier : les raccourcis « Inviter » et « Suivre », ainsi que la réponse à une alerte de chat, tapent à votre place une commande dans le chat du jeu (une frappe clavier simulée, que vous déclenchez vous-même à chaque fois) ; la notification de tour (Windows, désactivée par défaut) lit l'image de la fenêtre du jeu pendant un combat pour y reconnaître le nom de votre personnage. Rien de tout cela ne quitte votre ordinateur (voir la politique de confidentialité).\n\nLes conditions générales d'utilisation d'Ankama interdisent notamment l'usage de bots, de logiciels d'automatisation et de tout programme non autorisé s'exécutant avec le jeu, la modification des fichiers du jeu et l'usage de tout moyen de connexion aux jeux non proposé ou accepté par Ankama. Nous estimons que la lecture locale d'un fichier déjà produit par le jeu, sans connexion ni modification de celui-ci, se distingue de ces pratiques ; les deux fonctions optionnelles de l'overlay décrites ci-dessus s'en rapprochent davantage, et vous restez libre de ne pas les utiliser. Cette appréciation nous appartient et ne constitue ni une autorisation d'Ankama, ni un engagement de notre part sur la conformité de votre usage. C'est votre compte de jeu qui est en jeu, pas le nôtre : il vous appartient de consulter par vous-même les conditions générales d'utilisation actuelles d'Ankama (wakfu.com) et de vous assurer que votre usage de Wakfu Companion y reste conforme.\n\n## 3. Absence de garantie sur les données affichées\n\nLes statistiques, noms d'objets ou de monstres, images et autres informations affichées proviennent de l'analyse du fichier wakfu.log et d'un référentiel de données de jeu tenu par nos soins, sur le site comme dans l'overlay ; elles peuvent contenir des erreurs ou des approximations, ou être temporairement indisponibles, notamment après une mise à jour du jeu. Elles sont fournies à titre purement informatif, sans garantie d'exactitude, d'exhaustivité ou de fiabilité.\n\nCe référentiel a deux origines. Les objets et recettes sont issus des données qu'Ankama met à disposition des développeurs sous la Licence d'utilisation de données WAKFU, pour un usage personnel et non commercial ; la mention qu'elle impose figure au pied de chaque page. Les monstres, familles de monstres, donjons et tables de butin, qu'Ankama ne publie pas sous cette licence, ont été constitués par nos soins à partir des informations publiques du jeu lui-même, principalement son encyclopédie intégrée. L'ensemble de ces données, comme les images du jeu affichées, reste la propriété d'Ankama et est corrigé ou retiré sur simple demande de sa part (voir les mentions légales).\n\nAvec un compte, votre historique de combats et les profils de personnages qui s'y rattachent sont conservés sur nos serveurs. Ils reproduisent des informations de jeu (enregistrements de parties, profils de personnages) dont les conditions générales d'utilisation d'Ankama lui réservent la propriété : nous les conservons pour votre seul usage, ne les publions pas, ne les croisons pas entre comptes et les supprimons avec votre compte (voir la politique de confidentialité).\n\n## 4. Limitation de responsabilité\n\nWakfu Companion est fourni « en l'état », sans garantie d'aucune sorte. Dans la limite permise par la loi applicable, nous ne pourrons être tenus responsables d'un dommage direct ou indirect résultant de l'utilisation ou de l'impossibilité d'utiliser l'application ou l'overlay, d'une donnée erronée affichée, d'une interruption de service, ou d'une conséquence de votre usage sur votre compte de jeu (voir section 2).\n\n## 5. Disponibilité et évolution du service\n\nWakfu Companion est un projet personnel bénévole, développé sur son temps libre. Nous nous réservons le droit de suspendre, modifier ou arrêter tout ou partie du service à tout moment, sans préavis ni obligation de maintien. Vos données restent en votre possession : le bouton « Exporter » de l'onglet « Connexion » du profil vous permet à tout moment d'en sauvegarder une copie complète dans un fichier (configuration de l'appareil et, avec un compte, tout ce que nous détenons — voir la politique de confidentialité), tant que l'application reste accessible. En cas d'arrêt définitif du service, nous nous efforcerons de l'annoncer à l'avance et de vous laisser le temps de récupérer ainsi les données de votre compte. L'overlay vérifie à chaque lancement s'il existe une nouvelle version et vous propose de l'installer ; une version ancienne peut cesser de fonctionner avec le service sans préavis. Son code source est publié sous licence MIT, qui en régit la copie et la modification.\n\n## 6. Âge minimum\n\nLe mode invité, sans compte ni donnée transmise — sur le site comme dans l'overlay tant qu'aucun compte n'y est appairé —, est accessible sans condition d'âge particulière. La création d'un compte implique en revanche la transmission d'une adresse e-mail via Discord ou Google (voir la politique de confidentialité) : conformément à la réglementation française, un mineur de moins de 15 ans ne peut créer de compte qu'avec l'accord d'un titulaire de l'autorité parentale.\n\n## 7. Suppression de compte et comportements interdits\n\nVous pouvez supprimer votre compte à tout moment depuis l'onglet « Connexion » du profil (voir la politique de confidentialité). Nous nous réservons le droit de suspendre ou de supprimer un compte en cas d'usage frauduleux, de tentative d'atteinte à la sécurité du service, ou de non-respect des présentes CGU.\n\n## 8. Droit applicable et contact\n\nLes présentes CGU sont soumises au droit français. Pour toute question, écrivez à contact@wakfu-companion.com.",

    // SEO : titre d'onglet + meta description mis à jour dynamiquement par SeoService selon la
    // page/locale active (voir core/services/seo.service.ts). Distinct du contenu statique de
    // src/index.html (noscript, JSON-LD), qui ne peut pas lire ce dictionnaire à l'exécution.
    'seo.title.main': 'Wakfu Companion — Tracker de combat, historique et suivi en temps réel',
    'seo.description.main':
      'Wakfu Companion, le compagnon de jeu gratuit pour Wakfu : suivi des dégâts en combat (damage meter), historique de combats, kamas, XP, butin et chat, en lisant votre wakfu.log en temps réel dans le navigateur.',
    'seo.title.profile': 'Profil — Wakfu Companion',
    'seo.description.profile':
      'Profil Wakfu Companion : roster de personnages, alertes sonores, liste de suivi et préférences d’affichage.',
    'seo.title.legalNotice': 'Mentions légales — Wakfu Companion',
    'seo.description.legalNotice':
      'Mentions légales de Wakfu Companion : éditeur, hébergement, propriété intellectuelle et contact.',
    'seo.title.privacyPolicy': 'Politique de confidentialité — Wakfu Companion',
    'seo.description.privacyPolicy':
      'Politique de confidentialité de Wakfu Companion : données collectées, mode invité local, compte optionnel et vos droits.',
    'seo.title.termsOfService': "Conditions d'utilisation — Wakfu Companion",
    'seo.description.termsOfService':
      "Conditions générales d'utilisation de Wakfu Companion : description du service, position vis-à-vis d'Ankama, garanties et responsabilité.",
    'nativePair.title': "Connecter l'overlay",
    'nativePair.intro': "Saisis le code affiché par l'overlay Wakfu Companion sur ton ordinateur :",
    'nativePair.warning':
      "Ne confirme que si tu viens toi-même de lancer l'overlay Wakfu Companion sur ton ordinateur et que ce code y est affiché. Ne confirme jamais un code reçu par message.",
    'nativePair.codePlaceholder': "Code de l'overlay",
    'nativePair.info.title': "Détails de la demande d'appairage",
    'nativePair.info.loading': 'Vérification du code…',
    'nativePair.info.country': 'Pays',
    'nativePair.info.device': 'Appareil',
    'nativePair.info.age': 'Demandé',
    'nativePair.info.unknown': 'Inconnu',
    'nativePair.info.tor': 'Réseau Tor',
    'nativePair.info.ageSeconds': 'il y a {{n}} s',
    'nativePair.info.ageMinutes': 'il y a {{n}} min',
    'nativePair.info.hint':
      "Ces informations doivent correspondre à ton ordinateur et à l'instant où tu as lancé l'overlay. Sinon, ne confirme pas.",
    'nativePair.info.unavailable':
      "Détails de la demande indisponibles pour l'instant — ne confirme que si tu es certain d'avoir lancé l'overlay toi-même.",
    'nativePair.errorBrowserSessionRequired':
      "Cette confirmation doit se faire depuis un navigateur connecté à ton compte, pas depuis l'overlay.",
    'nativePair.confirm': 'Confirmer',
    'nativePair.confirming': 'Connexion en cours…',
    'nativePair.success': 'Overlay connecté ! Tu peux fermer cette page.',
    'nativePair.errorInvalid':
      "Ce code est invalide, expiré, ou déjà utilisé — relance l'appairage depuis l'overlay.",
    'nativePair.errorGeneric': 'Une erreur est survenue, réessaie.',
    'nativePair.loginPrompt': "Connecte-toi pour confirmer l'appairage.",
    'nativePair.errorRateLimited':
      'Trop de tentatives — patiente quelques minutes avant de réessayer.',
  },
  en: {
    'date.today': 'Today',
    'date.yesterday': 'Yesterday',
    'date.dayBeforeYesterday': 'The day before yesterday',
    'setup.dropTitle': 'DRAG « wakfu.log » HERE',
    'setup.dropSub': 'or click to browse your files',
    'setup.hint.button': 'Tip',
    'setup.hint.tooltip': 'Where to find this file?',
    'setup.hint.alt': 'Screenshot of File Explorer showing where the wakfu.log file is located',
    'setup.pathLabel': 'Default path:',
    'setup.reconnect.label': 'Previously connected file:',
    'setup.reconnect.button': 'Reconnect',
    'setup.reconnect.warning':
      'The browser requires confirmation every time you open it, for security reasons.',
    'setup.reconnect.chooseOther': 'Choose another file',
    'setup.unsupported.message':
      'This browser cannot read wakfu.log continuously. Use one of the compatible browsers below.',
    'setup.unsupported.download': 'Download',
    'setup.why.link': 'Why?',
    'setup.why.body':
      'Wakfu Companion needs to read your wakfu.log file continuously, as the game appends new lines to it, to show your damage, loot and chat in real time.<br>A regular file picker only captures a frozen snapshot at the moment you select it and would never detect lines added afterward. Only the browser\'s <a href="https://developer.mozilla.org/en-US/docs/Web/API/File_System_API" target="_blank">File System Access API</a> can keep a live connection to the file on your disk — it\'s currently only available in Chromium-based browsers (Chrome, Edge, Opera...), hence the list of compatible browsers.<br>No data is ever sent anywhere: reading happens entirely locally, in your browser.',
    'setup.mobileSkip.button': 'Continue without a log file',
    'setup.mobileSkip.loginPrompt':
      'Sign in with Discord or Google to continue without a log file — your characters and tracking will stay accessible from your account.',
    'setup.mobileSkip.simulatedFileName': 'No log file',
    'setup.overlaySkip.calloutTooltip':
      'Using Wakfu Overlay? It already reads wakfu.log for you: continue without a file.',
    'setup.overlaySkip.simulatedFileName': 'Overlay',

    'app.goHome': 'Back to home',
    'app.reset': 'Reset',
    'app.confirmReset': 'Reset the session?',
    'app.changeFile': 'Change file',
    'app.menu': 'Menu',
    'app.theme': 'Theme',
    'app.themeDark': 'Dark theme',
    'app.themeLight': 'Light theme',
    'app.language': 'Language',
    'app.gameServerUnset': 'Not specified',
    'app.gameServerUnsetTooltip': 'Game server not set',
    'app.gameServerFromCharacter': 'Server inferred from character {{name}}',
    'app.catalogUnavailable':
      'Ankama catalog unavailable: item/monster names and icons are not recognized right now.',
    'app.loading': 'Loading...',

    'damageMeter.header': 'Current Fight',
    'damageMeter.combatInfo': 'Combat info',
    'damageMeter.allies': 'Allies',
    'damageMeter.enemies': 'Enemies',
    'damageMeter.emptyAllies': 'No ally has dealt damage yet.',
    'damageMeter.emptyEnemies': 'No enemy has dealt damage yet.',
    'damageMeter.emptyCharactersHistory': 'No character dealt damage.',
    'damageMeter.emptyEnemiesHistory': 'No enemy dealt damage.',
    'damageMeter.statDamage': 'Damage',
    'damageMeter.statArmor': 'Armor',
    'damageMeter.statHeal': 'Heal',
    'damageMeter.emptyAlliesArmor': 'No ally has given armor yet.',
    'damageMeter.emptyEnemiesArmor': 'No enemy has given armor yet.',
    'damageMeter.emptyCharactersHistoryArmor': 'No character gave armor.',
    'damageMeter.emptyEnemiesHistoryArmor': 'No enemy gave armor.',
    'damageMeter.emptyAlliesHeal': 'No ally has healed yet.',
    'damageMeter.emptyEnemiesHeal': 'No enemy has healed yet.',
    'damageMeter.emptyCharactersHistoryHeal': 'No character healed.',
    'damageMeter.emptyEnemiesHistoryHeal': 'No enemy healed.',
    'damageMeter.noFight': 'No fight detected yet.',
    'damageMeter.won': 'Victory',
    'damageMeter.lost': 'Defeat',
    'damageMeter.interrupted': 'Interrupted',
    'damageMeter.interruptedHint':
      'The game was closed during this fight: no end of fight was recorded (neither a win nor a loss).',
    'damageMeter.breach': 'Breach',
    'damageMeter.ultimateBreach': 'Ultimate breach',
    'damageMeter.combatTab': 'Fight {{n}}',
    'damageMeter.turns': 'turns',
    'damageMeter.minutes': 'min',
    'damageMeter.seconds': 'sec.',
    'damageMeter.loot': 'Loot',
    'damageMeter.noLoot': 'No loot collected.',
    'damageMeter.lootSearchPlaceholder': 'Search an item...',
    'damageMeter.lootSearchClear': 'Clear search',
    'damageMeter.trackHint': 'Right-click to track',
    'damageMeter.classHint': 'Right-click to change class/gender',
    'damageMeter.sortName': 'Name',
    'damageMeter.sortQuantity': 'Quantity',
    'damageMeter.sortRarity': 'Rarity',
    'damageMeter.koTitle': 'KO',
    'damageMeter.fledTitle': 'Fled',
    'damageMeter.classOf': '{{#if name}}Class of {{name}}{{else}}Classes{{/if}}',
    'damageMeter.reassignHint': 'Right-click to reassign',
    'damageMeter.reassignTitle': 'Reassign {{spell}}',
    'damageMeter.reassignEmpty': 'No other entity available.',
    'damageMeter.viewCumulative': 'Cumulative',
    'damageMeter.viewTurn': 'Turn',
    'damageMeter.turnLabel': 'Turn {{n}}',
    'damageMeter.prevTurn': 'Previous turn',
    'damageMeter.nextTurn': 'Next turn',
    'items.interactTitle': 'Interact',
    'items.interactTooltip': 'Right-click to interact',
    'items.correctableTooltip': 'Click to correct',
    'items.doubtfulLootTooltip':
      "Unconfirmed origin: this item is not part of the known loot of this fight's monsters.",
    'items.follow': 'Follow',
    'items.alreadyWatched': 'Already followed',
    'items.modifyQuantity': 'Edit',
    'items.quantityDecrease': 'Decrease quantity',
    'items.quantityIncrease': 'Increase quantity',
    'items.unknown': 'Unknown item',
    'classPicker.showIcons': 'Small icons',
    'classPicker.showPortraits': 'Large portraits',
    'classPicker.showMale': 'Show male icons',
    'classPicker.showFemale': 'Show female icons',
    'damageMeter.items': 'item(s)',
    'damageMeter.experience': 'Experience',

    'tracker.header': 'Tracker',
    'tracker.searchPlaceholder': 'Enemy or resource name to track...',
    'tracker.add': 'Add',
    'tracker.empty': 'Add an enemy or a resource to track.',
    'tracker.remove': 'Remove',
    'tracker.reset': 'Reset to zero',
    'tracker.bulkDeleteStart': 'Multiple deletion',
    'tracker.bulkDeleteExit': 'Exit selection',
    'tracker.bulkDeleteConfirm': 'Delete ({{count}})',
    'tracker.bulkDeleteAllConfirm': 'Delete all',
    'tracker.bulkDeleteCheckboxTooltip': 'Select',
    'tracker.countUpMode': 'Incremental',
    'tracker.countDownMode': 'Countdown',
    'tracker.countdownTargetHint': 'Countdown starting value',
    'tracker.countdownTargetDecrease': 'Decrease target',
    'tracker.countdownTargetIncrease': 'Increase target',
    'tracker.countdownProgressTooltip': '{{mode}} · {{percent}}%',
    'tracker.countdownTargetLocked': 'Target fixed at creation',
    'tracker.countdownAlertTitle': 'Counter reached zero!',
    'tracker.goalMode': 'Goal',
    'tracker.goalTargetHint': 'Quantity to reach for the goal',
    'tracker.goalAlertTitle': 'Goal reached!',
    'tracker.monsters': 'Monsters',
    'tracker.items': 'Items',
    'tracker.confirmDelete': 'Remove?',
    'tracker.confirmYes': 'Yes',
    'tracker.confirmNo': 'No',
    'tracker.closeSearch': 'Close',
    'tracker.recipeTooltip': "Track the recipe's items",
    'tracker.recipeModalTitle': "Track the recipe's items",
    'tracker.recipeQuantityLabel': 'Quantity',
    'tracker.recipeConfirm': 'Confirm',
    'tracker.recipeNestTooltip': "Track this item's own ingredients instead of the item itself",
    'itemCategory.equipment': 'Equipment',
    'itemCategory.resources': 'Resources',
    'itemCategory.sublimations': 'Sublimations',
    'itemCategory.harvests': 'Harvests',
    'itemCategory.havenBag': 'Haven Bag',
    'itemCategory.cosmetics': 'Cosmetics',
    'itemCategory.craft': 'Craft',
    'itemCategory.misc': 'Miscellaneous',
    'itemCategory.monsters': 'Monsters',
    'wakfuAutocomplete.allCategories': 'All',
    'wakfuAutocomplete.noResultInCategory': 'No results in this category',

    'history.header': 'History',
    'history.tabCombats': 'Combats',
    'history.splitCombatsHeader': 'Combats',
    'history.collapseHint': 'Collapse',
    'history.expandHint': 'Expand',
    'history.search.placeholder': 'Search an enemy, an ally, an item...',
    'history.search.clear': 'Clear search',
    'history.search.empty': 'No fight matches this search.',
    'history.group.day': 'Day',
    'history.group.origin': 'Origin',
    'history.group.type': 'Dungeons & families',
    'history.group.session': 'Current session',
    'history.group.account': 'Account history',
    'history.group.otherType': 'Other fights',
    'history.group.fightCount': '{{count}} fight',
    'history.group.fightCountPlural': '{{count}} fights',
    'history.group.dungeonCount': '{{count}} dungeon',
    'history.group.dungeonCountPlural': '{{count}} dungeons',
    'history.group.collapseAll': 'Collapse all',
    'history.group.expandAll': 'Expand all',
    'history.source.error': 'Account history unavailable',
    'history.source.loadMore': 'Load more',
    'history.source.loadRange': 'Choose loading range',
    'history.source.loadWeek': '1 week',
    'history.source.loadMonth': '1 month',
    'history.source.loadYear': '1 year',

    'purchases.header': 'Purchases',
    'purchases.searchPlaceholder': 'Search an item or a date...',
    'purchases.empty': 'No purchase recorded.',
    'purchases.sortNewestFirst': 'Newest first',
    'purchases.sortOldestFirst': 'Oldest first',
    'purchases.hdvSource': 'Auction house',
    'purchases.reassignLines': 'Lines to reassign',
    'purchases.reassignNoSelection': 'Select at least one line',

    'trades.header': 'Trades',
    'trades.searchPlaceholder': 'Search an item, a date or a character...',
    'trades.empty': 'No trade recorded.',
    'pacts.header': 'Pact',
    'pacts.searchPlaceholder': 'Search an item or a date...',
    'pacts.empty': 'No pact extraction recorded.',
    'pacts.emptyLoot': 'No pact items yet.',
    'trades.acquired': 'Received',
    'trades.given': 'Given',
    'trades.kamas': 'Kamas',

    'profile.button': 'Profile',
    'profile.title': 'My profile',
    'profile.back': 'Back',
    'profile.exportData': 'Export my data',
    'profile.importData': 'Import data',
    'bugReport.open': 'Report a bug',
    'bugReport.title': 'Report a bug',
    'bugReport.intro':
      'To help us fix a bug, send us your anonymized wakfu.log file. It holds everything needed to reproduce the issue, without your personal data.',
    'bugReport.step1':
      'Choose your wakfu.log file below: an anonymized copy, "{{fileName}}", is downloaded automatically.',
    'bugReport.step2':
      'Attach it to an email describing the issue (what you were doing, what you expected, the approximate time) and send it to',
    'bugReport.removedTitle': 'What is removed or replaced:',
    'bugReport.removedPrivate': 'private messages, removed entirely;',
    'bugReport.removedNames':
      'player names, character IDs and Ankama accounts, replaced with "Anonyme-…";',
    'bugReport.removedChat': 'public chat message content, replaced with neutral text;',
    'bugReport.removedTechnical':
      "the login token, your computer's user name, your local IP address and email addresses.",
    'bugReport.localOnly':
      'Anonymization runs entirely in your browser: your file is never sent anywhere.',
    'bugReport.pickFile': 'Choose wakfu.log and anonymize',
    'bugReport.done':
      '"{{fileName}}" downloaded: {{players}} player(s) anonymized, {{privateMessages}} private message(s) removed.',
    'bugReport.failed': 'Could not read this file. Make sure it is wakfu.log and try again.',
    'profile.importError': 'Invalid file: this is not a Wakfu Companion export.',
    'profile.noPseudo': 'No nickname set',
    'profile.editPseudo': 'Edit nickname',
    'profile.pseudoPlaceholder': 'Your nickname...',
    'profile.avatarLabel': 'Avatar',
    'profile.avatarDesc': 'Customize your nickname and the avatar shown in the app.',
    'profile.avatarGalleryMmo': 'MMO Gallery',
    'profile.avatarGalleryBarbottine': 'Fan-Art - Barbottine',
    'profile.avatarGalleryHoopyon': 'Fan-Art - Hoopyon',
    'profile.avatarGalleryPapetona': 'Fan-Art - Papetona',
    'profile.avatarFanartCredit':
      'All avatars are available for selection to customize Ankama accounts, thanks to them!',
    'profile.avatarFanartLinkLabel': 'See all avatars on my Ankama account',
    'profile.dashboardLayout.title': 'Dashboard layout',
    'profile.dashboardLayout.desc':
      'Choose the position of the menu, the objectives, Chat, Combat, Purchases, Trades, or how to group them under a single History card.',
    'profile.dashboardLayout.reset': 'Reset',
    'profile.dashboardLayout.defaultBadge': 'Current default',
    'profile.dashboardLayout.summaryMenu': 'Menu: {{value}}',
    'profile.dashboardLayout.summaryKpi': 'Objectives: {{value}}',
    'profile.dashboardLayout.summaryBodyEqualOne': 'Even split (1 view)',
    'profile.dashboardLayout.summaryBodyEqualMany': 'Even split ({{count}} views)',
    'profile.dashboardLayout.summaryBodyFocus': 'Highlighted — {{target}}',
    'profile.dashboardLayout.summaryBodyFocusFallback':
      '(falling back until {{target}} is available)',
    'profile.dashboardLayout.summaryBodyEmpty': 'no view visible',
    'profile.dashboardLayout.menuTitle': 'Menu position',
    'profile.dashboardLayout.menuDesc':
      'The navigation rail runs along a screen edge, or folds under the header.',
    'profile.dashboardLayout.menu.left.name': 'Left',
    'profile.dashboardLayout.menu.left.desc': 'Vertical rail along the left edge.',
    'profile.dashboardLayout.menu.right.name': 'Right',
    'profile.dashboardLayout.menu.right.desc': 'Vertical rail along the right edge.',
    'profile.dashboardLayout.menu.topLeft.name': 'Top · left-aligned',
    'profile.dashboardLayout.menu.topLeft.desc':
      'Horizontal bar under the header, icons on the left.',
    'profile.dashboardLayout.menu.topRight.name': 'Top · right-aligned',
    'profile.dashboardLayout.menu.topRight.desc':
      'Horizontal bar under the header, icons on the right.',
    'profile.dashboardLayout.kpiTitle': 'Objectives position',
    'profile.dashboardLayout.kpiDesc':
      'Objectives are the list you build yourself (monsters, items to watch) — never a separate panel.',
    'profile.dashboardLayout.kpi.top.name': 'Row, at the top',
    'profile.dashboardLayout.kpi.top.desc': 'Horizontal bar above the panels.',
    'profile.dashboardLayout.kpi.bottom.name': 'Row, at the bottom',
    'profile.dashboardLayout.kpi.bottom.desc': 'Horizontal bar below the panels.',
    'profile.dashboardLayout.kpi.left.name': 'Column, on the left',
    'profile.dashboardLayout.kpi.left.desc': 'Vertical list, handy with lots of objectives.',
    'profile.dashboardLayout.kpi.right.name': 'Column, on the right',
    'profile.dashboardLayout.kpi.right.desc': 'Same vertical list, along the right edge.',
    'profile.dashboardLayout.historyTitle': 'History grouping',
    'profile.dashboardLayout.historyDesc':
      'By default, Purchases, Trades and Pact are grouped under "History" and Fights get their own card. Check at least two to form a History block.',
    'profile.dashboardLayout.historyOn': "Grouped under 'History'.",
    'profile.dashboardLayout.historyOff': 'Its own card.',
    'profile.dashboardLayout.historyGroupNeedsTwo': 'Check at least 2 to group them.',
    'profile.dashboardLayout.historySplitSummaryOne': '→ 1 history card: {{names}}',
    'profile.dashboardLayout.historySplitSummaryMany': '→ {{count}} history cards: {{names}}',
    'profile.dashboardLayout.orderTitle': 'Block order',
    'profile.dashboardLayout.orderDesc':
      'Drag a card onto another to swap places, or use the arrows that appear on hover. In highlight mode, only the secondary cards (stacked alongside) can swap order — the highlighted card itself is chosen just above.',
    'profile.dashboardLayout.orderHint':
      'This preview shows every active card, even ones currently collapsed on the real dashboard.',
    'profile.dashboardLayout.bodyTitle': 'Body composition',
    'profile.dashboardLayout.bodyDesc': "Whatever's left once the menu and objectives are placed.",
    'profile.dashboardLayout.body.equal.name': 'Even split',
    'profile.dashboardLayout.body.equal.desc':
      'All visible cards the same size, never more than 2 columns.',
    'profile.dashboardLayout.body.focus.name': 'Highlight',
    'profile.dashboardLayout.body.focus.desc':
      'One card takes most of the space, the rest share the remainder evenly.',
    'profile.dashboardLayout.focusTargetLabel': 'View to highlight',
    'profile.dashboardLayout.focusTargetHint':
      "If the chosen view isn't visible, an even split applies until it is again.",
    'profile.dashboardLayout.focusSideLabel': 'Side of the other sections',
    'profile.dashboardLayout.focusSide.left': 'Sections on the left',
    'profile.dashboardLayout.focusSide.right': 'Sections on the right',
    'profile.dashboardLayout.slot.menu': 'Menu',
    'profile.dashboardLayout.slot.kpi': 'Objectives',
    'profile.dashboardLayout.slot.histCombats': 'Combats',
    'profile.dashboardLayout.slot.purchases': 'Purchases',
    'profile.dashboardLayout.slot.trades': 'Trades',
    'profile.dashboardLayout.slot.pacts': 'Pact',
    'profile.dashboardLayout.slot.chat': 'Chat',
    'profile.dashboardLayout.slot.recap': 'Session recap',
    'profile.dashboardLayout.slot.histGroupFull': 'History',
    'profile.dashboardLayout.slot.histGroupLegend': 'History (grouped)',
    'profile.dashboardLayout.slot.histGroupPartial': 'History ({{parts}})',
    'profile.themeLabel': 'Theme',
    'profile.themeHint': 'Choose the appearance of the app: dark, or one of 4 light variants.',
    'profile.themeDark': 'Dark',
    'profile.themeA': 'Slate',
    'profile.themeB': 'Parchment',
    'profile.themeC': 'Nordic',
    'profile.themeD': 'High Contrast',
    'profile.colorblindLabel': 'Colorblind mode',
    'profile.colorblindOff': 'Off',
    'profile.colorblindRedGreen': 'Protanopia & Deuteranopia',
    'profile.colorblindRedGreenShort': 'Prot./Deut.',
    'profile.colorblindTritanopia': 'Tritanopia',
    'profile.colorblindTritanopiaShort': 'Trit.',
    'profile.colorblindHint':
      'Corrects sensitive colors (win/loss, elemental damage) based on the colorblindness type chosen.',
    'profile.colorblindSwatchEarth': 'Earth',
    'profile.colorblindSwatchWater': 'Water',
    'profile.colorblindSwatchLight': 'Light',
    'profile.colorblindSwatchCommon': 'Common rarity',
    'profile.colorblindSwatchRare': 'Rare rarity',
    'profile.colorblindSwatchMythical': 'Mythical rarity',
    'profile.colorblindSwatchLegendary': 'Legendary rarity',
    'profile.colorblindSwatchRelic': 'Relic rarity',
    'profile.colorblindSwatchMemory': 'Memory rarity',
    'profile.colorblindSwatchEpic': 'Epic rarity',
    'profile.tabAvatar': 'Avatar',
    'profile.tabColorblind': 'Colorblindness',
    'profile.tabAlerts': 'Alerts',
    'profile.tabCharacters': 'Characters',
    'profile.tabConnection': 'Sign in',
    'profile.tabListTooltip': 'All tabs',
    'profile.railIdentity': 'Identity',
    'profile.railCustomization': 'Customization',
    'profile.railAccessibility': 'Accessibility',
    'profile.railSoundAlerts': 'Sound alerts',
    'profile.railCollapse': 'Collapse',
    'profile.railExpand': 'Expand',
    'profile.soundItemsLabel': 'Alert',
    'profile.alertsDesc': 'Items that trigger a sound alert and an on-screen toast when picked up.',
    'profile.testSound': 'Test the alert sound',
    'profile.soundItemPlaceholder': 'Add an item to watch…',
    'profile.followedItemsLabel': 'Watched items',
    'profile.soundOn': 'Sound on',
    'profile.soundOff': 'Sound off (message kept)',
    'profile.lootAlertTitle': 'Item obtained!',
    'profile.closeToast': 'Close',
    'profile.lootAlertSoundBlocked': 'Sound blocked by the browser: click the page to enable it.',
    'profile.alertTimingLabel': 'Alert close timing',
    'profile.secondsUnit': 'sec.',
    'profile.autoCloseLabel': 'Auto',
    'profile.manualCloseLabel': 'Manual',
    'profile.manualCloseTooltip': 'The toast will only close when you press the × button.',
    'profile.autoCloseTooltipSingular':
      'The toast will close automatically after {{seconds}} second.',
    'profile.autoCloseTooltipPlural':
      'The toast will close automatically after {{seconds}} seconds.',
    'profile.rosterLabel': 'Characters',
    'profile.rosterDesc':
      'Declare your characters to tell them apart from enemies in the tracker and compute your earnings per account.',
    'profile.rosterEmptyState':
      'No characters on this account yet — add one above to see it in the tracker.',
    'profile.gameServerNone': 'None',
    'profile.rosterAddAccount': 'Add an account',
    'profile.rosterEmpty': 'No account declared.',
    'profile.rosterAccountPlaceholder': 'Account name...',
    'profile.rosterRemoveAccount': 'Remove this account',
    'profile.rosterRenameAccount': 'Rename this account',
    'profile.rosterAccountNameLabel': 'Account name',
    'profile.rosterAccountServerLabel': 'Server',
    'profile.rosterAddCharacter': 'Add a character',
    'profile.rosterCharacterNamePlaceholder': 'Character name...',
    'profile.rosterPickClass': 'Choose class',
    'profile.rosterDefaultAccountLabel': 'Main',
    'profile.rosterUnnamedAccount': 'Account {{index}}',
    'profile.rosterRenameCharacter': 'Rename this character',
    'profile.rosterRemoveCharacter': 'Remove this character',
    'profile.confirmRemoveAccount': 'Delete this account?',
    'profile.confirmDeleteCharacter': 'Delete this character?',
    'profile.rosterViewList': 'List view',
    'profile.rosterViewGrid': 'Grid view',
    'profile.rosterCharacterCountOne': '{{n}} Character',
    'profile.rosterCharacterCountMany': '{{n}} Characters',

    'chat.header': 'Chat',
    'chat.collapseHint': 'Collapse',
    'chat.expandHint': 'Expand',
    'chat.filtersToggle': 'Filters',
    'chat.filterPlaceholder': 'Filter messages...',
    'chat.filterChannelGlobal': 'Global',
    'chat.empty': 'No messages yet.',
    'chat.scrollToBottom': 'Scroll to bottom',
    'chat.channel.proximite': 'Nearby',
    'chat.channel.groupe': 'Party',
    'chat.channel.guilde': 'Guild',
    'chat.channel.recrutement': 'Recruitment',
    'chat.channel.commerce': 'Trade',
    'chat.channel.communaute': 'Community',

    'sessionRecap.title': 'Session Recap',
    'sessionRecap.titleGeneric': 'Recap',
    'sessionRecap.duration': 'Duration',
    'sessionRecap.kamas': 'Kamas',
    'sessionRecap.earned': 'Earned',
    'sessionRecap.spent': 'Spent',
    'sessionRecap.xpByCharacter': 'Experience',
    'sessionRecap.noXp': 'No XP recorded yet.',
    'sessionRecap.combats': 'Fights',
    'sessionRecap.wins': 'Win',
    'sessionRecap.losses': 'Loss',
    'sessionRecap.challenges': 'Challenges',
    'sessionRecap.challengePassed': 'Passed',
    'sessionRecap.challengeFailed': 'Failed',
    'sessionRecap.showMore': 'Show more',
    'sessionRecap.showLess': 'Show less',
    'sessionRecap.lootSearchPlaceholder': 'Search an item…',
    'sessionRecap.period.session': 'Session',
    'sessionRecap.period.day': 'Day',
    'sessionRecap.period.month': 'Month',
    'sessionRecap.period.year': 'Year',
    'sessionRecap.period.loading': 'Loading…',
    'sessionRecap.period.error': 'Could not load these stats.',
    'sessionRecap.period.kamasFromCombat': 'Combats',
    'sessionRecap.period.kamasFromHdvSales': 'Auction house',
    'sessionRecap.period.kamasSpentOnPurchases': 'Purchases',
    'sessionRecap.period.kamasTradesAcquired': 'Trades received',
    'sessionRecap.period.kamasTradesGiven': 'Trades given',
    'sessionRecap.period.prev': 'Previous period',
    'sessionRecap.period.next': 'Next period',
    'sessionRecap.period.noDungeon': 'No dungeon',
    'sessionRecap.period.noDungeons': 'No fights in this period.',
    'sessionRecap.period.noFamily': 'Unknown family',
    'sessionRecap.period.otherFamily': 'Other',
    'sessionRecap.period.familiesSection': 'Families',
    'sessionRecap.period.pickDate': 'Pick a date',
    'sessionRecap.period.dungeonType.twoRooms': '2-room dungeon',
    'sessionRecap.period.dungeonType.threeRooms': '3-room dungeon',
    'sessionRecap.period.dungeonType.fourRooms': '4-room dungeon',
    'sessionRecap.period.dungeonType.threePlayers': '3-player dungeon',
    'sessionRecap.period.dungeonType.ultimateBoss': 'Ultimate boss',
    'sessionRecap.period.dungeonType.breach': 'Breach',
    'sessionRecap.period.dungeonType.ultimateBreach': 'Ultimate breach',
    'sessionRecap.period.dungeonType.arcade': 'Arcade dungeon',
    'sessionRecap.period.dungeonTiles': 'Dungeons',
    'sessionRecap.detail.cumulative': 'Cumulative',
    'sessionRecap.detail.byGroup': 'Dungeon & Family',
    'sessionRecap.detail.byType': 'Type',

    'help.tooltip': 'How does this work?',
    'help.combat.title': 'Current Fight',
    'help.combat.body':
      'The current fight shows at the top of the Fights card, read live from wakfu.log. Several fighters with the same name (e.g. identical enemies) are numbered #1, #2… to stay distinct.\n\nWith simultaneous fights (several accounts), "Fight 1, Fight 2…" tabs let you pick which one to show.\n\nThe Cumulative/Turn switch toggles between the whole-fight total and one specific turn, navigable with ‹ › or the arrow keys. The Damage/Armor/Heal switch changes the statistic shown. The colored bar under each name is its share of the total.\n\nClicking a name expands the breakdown by spell and element.\n\nDragging a name from one list to the other fixes a misclassified ally or enemy.\n\nRight-click an ally: change their displayed class/gender.\nRight-click an enemy: add it to tracking.\nRight-click a spell line (Damage statistic): reassign that attack and its damage to another fighter, when automatic attribution got it wrong.\n\nClicking the "Current Fight" header collapses it; its badge shows the number of active fights.',
    'help.tracker.title': 'Tracker',
    'help.tracker.body':
      'Keeps a counter for each item or enemy added, moved automatically on every pickup or victory. The initial load of the file does not count: only new lines move the counters.\n\nThe + button opens a search (items AND enemies); on mobile, it is always visible.\n\nThe mode switch picks incremental (starts at 0, goes up without limit), countdown (starts at the target, goes down to 0 then triggers an alert) or goal (starts at 0, goes up to the target then triggers an alert). The 10 to 1000 chips add to the target (Alt+click to subtract). The target is set at creation.\n\nThe recipe icon (items with a known crafting recipe) creates in one click a countdown for each ingredient, multiplied by the desired quantity — including ingredients that have a recipe themselves, nestable recursively. An ingredient already tracked gets its target added up.\n\nOn desktop, clicking a tile expands it (full name, current value editable by hand, reset button) and drag and drop reorders the tracking.\n\nFrom 3 entries, the − button turns on multiple selection. With nothing selected, "Delete all" clears the tracking without asking for confirmation.',
    'help.fightHistory.title': 'History > Fights',
    'help.fightHistory.body':
      "Keeps the session's last 30 fights in memory: outcome (victory, defeat or interrupted), number of turns, duration, damage per character/enemy, loot and XP. Signed in to an account, the full history is also saved with no limit and can be loaded further back with the \"Load more\" button (the arrow next to it picks the range: 1 week, 1 month or 1 year); as a guest, only these last 30 fights remain available.\n\nThe search field filters fights by enemy, ally or loot item.\n\nFights can be grouped in three ways (buttons above the list): Day, Origin (current session separated from the account history, signed in only) and Dungeons & families (by dungeon/breach, or by monster family). The button next to it collapses or expands every group.\n\nFights from the same dungeon (successive rooms and boss attempt(s)) are automatically gathered under a single collapsed entry, so the boss isn't lost among the rooms — the number of fights and total run duration replace the individual details while it stays collapsed. When this dungeon's stone is in the boss fight's loot, a badge shows on its illustration.\n\nThe fight illustration prioritizes a dungeon boss, then an archmonster, a dominant, or failing that the monster that dealt the most damage.\n\nAn expanded fight offers the same Cumulative/Turn and Damage/Armor/Heal switches as the current fight. Its loot (victories only) sorts by name, quantity or rarity.\n\nRight-click a loot item (or click its key): fix its identity when several items share that name.\nRight-click an ally: change their displayed class/gender.\nRight-click a spell line in a fighter's details: reassign that attack to another fighter.",
    'help.purchases.title': 'History > Purchases',
    'help.purchases.body':
      'Automatically detects a purchase (shop or Auction House) when a kamas loss is immediately followed by picking up an item. A kamas payout collected from the Auction House (a kamas gain outside combat and outside a trade) is also recorded here, under the source “Auction House”, with no item or quantity.\n\nGrouped by day, sortable from newest to oldest (or the reverse) and filterable with a search (item name or date). Signed in, the full history is saved with no limit and can be loaded day by day with the "Load more" button (the arrow next to it picks the range: 1 week, 1 month or 1 year); as a guest, only purchases from the current session are visible.\n\nRight-click an item: add it to tracking in one click ("+ Track") and, when several items share that name, fix its identity.',
    'help.trades.title': 'History > Trades',
    'help.trades.body':
      'Records trade-window exchanges with ANOTHER player: items and kamas given/received.\n\nTrades between two characters of your own roster (declared in Profile > Characters) are NOT recorded: they aren\'t real trades with another player.\n\nGrouped by day, sortable from newest to oldest (or the reverse) and filterable with a search (character, item or date). Signed in, the full history is saved with no limit and can be loaded further back with the "Load more" button (the arrow next to it picks the range: 1 week, 1 month or 1 year); as a guest, only trades from the current session are visible.\n\nRight-click a given or received item: fix its identity when several items share that name.',
    'help.pacts.title': 'History > Pact',
    'help.pacts.body':
      'The game\'s "Pact" feature diverts your combat loot into a separate dimension: your fights then show no loot of their own, items only becoming visible again once manually extracted in-game.\n\nWithout an account, this card only appears after a first extraction is detected in the log file; with an account, it is always visible. Each extraction keeps its own timestamped line, with the full list of items collected at that moment — never merged with another extraction.\n\nGrouped by day, sortable from newest to oldest (or the reverse) and filterable with a search (item name or date). Signed in, the full history is saved with no limit and can be loaded further back with the "Load more" button (the arrow next to it picks the range: 1 week, 1 month or 1 year); as a guest, only extractions from the current session are visible.\n\nRight-click an extracted item: fix its identity when several items share that name.',
    'help.chat.title': 'Chat',
    'help.chat.body':
      'Shows chat messages read from wakfu.log, sorted by channel (Proximity, Group, Guild, Recruitment, Trade, Community).\n\nChannel buttons let you show only some channels.\n\nCustom searches (text + channel, or Global for every channel) can be added: they match the message AND its author\'s name. A matching message is highlighted and plays a sound alert — searches never hide any message, they only flag it.\n\nWhen the chat is collapsed into the menu, a counter there shows the number of messages matching your searches.\n\nAuto-scroll stops as soon as you scroll up manually; the "↓" button brings you back.',
    'help.profileAlerts.title': 'Profile > Alerts',
    'help.profileAlerts.body':
      'Choose the items that trigger an alert (sound + message + confetti) when picked up. The "+" search adds items beyond the 10 defaults, which can then be removed individually (cross on the tile) — unlike the default items, which can never be removed.\n\nThe speaker icon on each tile turns this item\'s sound on or off: with the sound off, the message and confetti still show. The test button replays the sound to check the setting without waiting for a real pickup.\n\nThe message closes automatically after the delay set here (Auto mode), or stays until closed manually (Manual mode).',
    'help.profileTheme.title': 'Profile > Accessibility > Theme',
    'help.profileTheme.body':
      "Choose the app's appearance: the original dark theme, or one of 4 light variants (Slate, Parchment, Nordic, High Contrast), each tuned to stay readable on a light background.\n\nThis choice is independent from the colorblind mode just below, but the two combine: colorblind-adjusted colors apply on top of whichever theme is active, dark or light.",
    'help.profileColorblind.title': 'Profile > Accessibility > Colorblindness',
    'help.profileColorblind.body':
      "Adapts the app's most sensitive colors (win/loss, elemental damage, item rarity, chat channels) to the colorblindness type you choose, so they stay distinguishable.\n\nProtanopia and deuteranopia are grouped under a single option: both cause the same red-green confusion, so the same correction applies to both.\n\nThe before/after preview under the selector shows exactly which colors change with the currently chosen profile.",
    'help.profileConnection.title': 'Profile > Sign in',
    'help.profileConnection.body':
      'Sign in with Discord or Google to find your settings, characters and tracking on all your devices.\n\nSigning in is optional: without an account the app works exactly the same way and all your data stays in this browser.\n\nWe never handle passwords. Only your verified email address is kept, to recognise your account. Game chat content is never sent.\n\nOn your first sign-in, if data already exists locally and/or on the account, you choose what to do with it yourself: nothing is ever merged automatically.\n\nAn account uses a single provider: always sign in with the one (Discord or Google) you created it with.\n\nOnce signed in, this same tab lets you manage your connected devices (revoke access), force an immediate sync, export all your data, or delete your account.\n\nWith or without an account, the ↓ Export and ↑ Import buttons at the top of the profile save and restore your settings as a JSON file.',
    'help.profileCharacters.title': 'Profile > Characters',
    'help.profileCharacters.body':
      "Declare your accounts' characters here: this lets the app recognize you in the logs and correctly tell apart your internal exchanges (between your own characters, never recorded) from trades with other players.\n\nMultiple accounts can be added (multi-account), each renameable; the \"Add character\" button opens a form (name, class, gender) to declare each character, and drag and drop then reorders an account's characters.\n\nEach account can be assigned a game server: used to tag history and the header's server badge with the right world when you play on several servers.",

    'onboarding.helpButton': 'Walkthrough',
    'onboarding.prev': 'Previous',
    'onboarding.next': 'Next',
    'onboarding.finish': 'Start playing',
    'onboarding.help.replay': 'Replay the whole walkthrough',
    'onboarding.help.replayDesc': 'From the start, {{count}} steps',
    'onboarding.help.jumpTo': 'Jump straight to…',
    'onboarding.welcome.title': 'Welcome to Wakfu Companion',
    'onboarding.welcome.desc':
      "Your game companion reads Wakfu's log live: damage, loot, kamas, chat, alerts. Six chapters cover it all — go through them in order or pick what you need.",
    'onboarding.chat.title': 'The game chat, filtered for you',
    'onboarding.done.title': "You're all set!",

    'onboarding.toc': 'Contents',
    'onboarding.skip': 'Skip to summary',
    'onboarding.intro': 'Introduction',
    'onboarding.outro': 'Wrap-up',
    'onboarding.chapterNumber': 'Chapter {{n}}',
    'onboarding.chapterStep': '{{count}} step',
    'onboarding.chapterSteps': '{{count}} steps',
    'onboarding.track.label': 'Tour',
    'onboarding.track.full': 'Full',
    'onboarding.track.essential': 'Essentials',
    'onboarding.zoomHint': 'Click to enlarge',
    'onboarding.chapter.start.label': 'Getting started',
    'onboarding.chapter.start.desc': 'Log file, header',
    'onboarding.chapter.tracker.label': 'Tracking',
    'onboarding.chapter.tracker.desc': 'Counters, modes, recipes',
    'onboarding.chapter.fight.label': 'Fights',
    'onboarding.chapter.fight.desc': 'Live, fixes, history',
    'onboarding.chapter.history.label': 'History & recap',
    'onboarding.chapter.history.desc': 'Purchases, trades, pact, totals',
    'onboarding.chapter.chat.label': 'Chat & alerts',
    'onboarding.chapter.chat.desc': 'Channels, searches, loot',
    'onboarding.chapter.custom.label': 'Personalize',
    'onboarding.chapter.custom.desc': 'Profile, layout, themes, account',
    'onboarding.welcome.eyebrow': 'Walkthrough · {{count}} steps',
    'onboarding.done.eyebrow': "Let's go",
    'onboarding.done.intro': 'Two habits for later:',
    'onboarding.done.help1':
      '<b>The "?" on each panel</b> explains its rules and limits in detail.',
    'onboarding.done.help2':
      '<b>The Walkthrough button in the header</b> replays this guide or jumps straight to a chapter. On mobile, it is in the ☰ menu.',
    'onboarding.done.outro':
      'Launch Wakfu and start a fight: your numbers show up on their own. Have fun!',
    'onboarding.setup.toc': 'Connect wakfu.log',
    'onboarding.setup.title': 'Connect your log file, just once',
    'onboarding.setup.lede':
      'The app reads wakfu.log continuously, locally in your browser. No game data is sent over the Internet.',
    'onboarding.setup.l1':
      '<b>Drop the file</b>Drag wakfu.log onto the area or click to open it. Only wakfu.log is accepted: wakfu_chat.log is rejected.',
    'onboarding.setup.l2': '<b>Hint</b>A screenshot of the file explorer shows where the file is.',
    'onboarding.setup.l3':
      "<b>Default path</b>%AppData%\\zaap\\gamesLogs\\wakfu\\logs\\ — paste it into the explorer's address bar.",
    'onboarding.setup.l4':
      '<b>Why?</b>Explains why only Chrome, Edge and Opera can follow the file live.',
    'onboarding.setup.l5':
      '<b>Without a file</b>Sign in with Discord or Google: characters and tracking stay available, without live reading.',
    'onboarding.setup.l6':
      '<b>Wakfu Overlay</b>Already using it? It reads wakfu.log for you: continue without a file.',
    'onboarding.setup.m1':
      '<b>When you come back</b> The browser asks for confirmation again. One click on "Reconnect" is enough.',
    'onboarding.setup.m2':
      '<b>Unsupported browser</b> Firefox and Safari cannot follow a file live. Links to compatible browsers are offered.',
    'onboarding.setup.m3':
      '<b>On mobile</b> No browser can read the file: use "Continue without a log file" (5).',
    'onboarding.header.toc': 'The header',
    'onboarding.header.title': 'The header, your control bar',
    'onboarding.header.lede':
      'Everything about the session and your global preferences fits on a single line.',
    'onboarding.header.r1': 'Left side: the session',
    'onboarding.header.r2': 'Right side: your preferences',
    'onboarding.header.n1':
      '<b>Server</b>: inferred from the last of your characters seen in the log. "Not set" opens Profile › Characters.',
    'onboarding.header.n2':
      '<b>Change file</b>: forgets the connected file and goes back to the connection screen.',
    'onboarding.header.n3':
      '<b>Reset</b>: resets the session, including tracking counters and your manual fixes.',
    'onboarding.header.n4': '<b>Walkthrough</b>: replay this guide or jump straight to a chapter.',
    'onboarding.header.n5': '<b>Theme</b>: switch dark / light.',
    'onboarding.header.n6': '<b>Language</b>: French, English, Spanish or Portuguese.',
    'onboarding.header.n7':
      '<b>Profile</b>: your avatar. The "NEW" badge flags a profile section you have not visited yet.',
    'onboarding.trackAdd.toc': 'Add a tracker',
    'onboarding.trackAdd.title': 'Track an item or a monster in two clicks',
    'onboarding.trackAdd.lede':
      'Tracking automatically counts your pickups and victories with every new log line.',
    'onboarding.trackAdd.l1':
      '<b>Pick the mode</b>Incremental, Countdown or Goal. The chosen mode becomes the default.',
    'onboarding.trackAdd.l2':
      '<b>Search</b>Items and monsters in the same search. Filter by category, confirm with Enter.',
    'onboarding.trackAdd.l3':
      '<b>Quick target</b>Each 10 / 50 / 100 / 500 / 1000 chip adds to the target. Alt+click subtracts it.',
    'onboarding.trackAdd.l4': '<b>Exact target</b>Type any value from 1 to 9,999.',
    'onboarding.trackAdd.m1':
      '<b>Results</b> Entries already tracked are greyed out. The scroll icon marks an item that has a recipe.',
    'onboarding.trackModes.toc': 'The three modes',
    'onboarding.trackModes.title': 'Three ways to count',
    'onboarding.trackModes.lede':
      'Each tile shows its mode: a plain number, or an "x / target" counter with its icon.',
    'onboarding.trackModes.m1':
      '<b>Incremental</b> Starts at 0 and goes up without limit. Great for measuring a farming session.',
    'onboarding.trackModes.m2':
      '<b>Countdown</b> Starts at the target and goes down to 0. At 0: "Counter depleted!" alert.',
    'onboarding.trackModes.m3':
      '<b>Goal</b> Starts at 0 and goes up to the target. Reached: "Goal reached!" alert.',
    'onboarding.trackModes.tip':
      'The initial load of the file never counts: only lines written after connecting move your counters.',
    'onboarding.trackManage.toc': 'Manage tiles',
    'onboarding.trackManage.title': 'Fix, reset, tidy up',
    'onboarding.trackManage.lede':
      'Click a tile to expand it. It shows the full name and the actions.',
    'onboarding.trackManage.r1': 'An expanded tile',
    'onboarding.trackManage.a1':
      '<b>Current value</b>: fix the counter by hand. The target itself is set at creation.',
    'onboarding.trackManage.a2': '<b>Reset</b>: back to 0, or to the target for a countdown.',
    'onboarding.trackManage.a3': '<b>Remove</b>: "Yes / No" confirmation.',
    'onboarding.trackManage.a4': 'Drag and drop a tile to change the order (on desktop).',
    'onboarding.trackManage.r2': 'Bulk cleanup',
    'onboarding.trackManage.b1':
      '<b>− button</b>: appears from 3 entries. It turns on multiple selection.',
    'onboarding.trackManage.b2':
      '<b>Delete (n)</b>: removes the selection. With nothing selected, the button becomes "Delete all".',
    'onboarding.trackManage.b3': 'Careful: bulk deletion has no confirmation.',
    'onboarding.recipe.toc': 'Recipes',
    'onboarding.recipe.title': 'A whole recipe in one click',
    'onboarding.recipe.lede':
      'For a craftable item, tracking creates a countdown for each ingredient.',
    'onboarding.recipe.r1': 'In the search',
    'onboarding.recipe.a1':
      '<b>Scroll icon</b>: opens the recipe window instead of adding the item itself. It only appears for a craftable item.',
    'onboarding.recipe.r2': 'Quantity and ingredients',
    'onboarding.recipe.b1': '<b>Quantity</b>: ingredients are multiplied accordingly.',
    'onboarding.recipe.b2':
      '<b>Ingredients</b>: an ingredient with its own recipe can be replaced by its sub-ingredients, recursively.',
    'onboarding.recipe.b3':
      '<b>Confirm</b>: creates countdowns. If an ingredient is already tracked, its target adds up.',
    'onboarding.fightLive.toc': 'Live fight',
    'onboarding.fightLive.title': 'Who hits the hardest, live',
    'onboarding.fightLive.lede':
      'The current fight shows at the top of the Fights card, fed line by line.',
    'onboarding.fightLive.l1':
      '<b>Cumulative / Turn</b>The whole-fight total, or one turn in detail. Navigate with ‹ › or the arrow keys.',
    'onboarding.fightLive.l2':
      '<b>Damage · Armor · Heal</b>Changes the statistic shown by both lists.',
    'onboarding.fightLive.l3':
      '<b>Enemies</b>With their total. Same-name fighters are numbered #1, #2…',
    'onboarding.fightLive.l4':
      '<b>Allies</b>The bar under each name shows their share of the total. Click to expand the breakdown by spell and element.',
    'onboarding.fightLive.tip':
      'Several accounts fighting at the same time? A "Fight 1, Fight 2…" tab appears for each.',
    'onboarding.fightViews.toc': 'Turn by turn & stats',
    'onboarding.fightViews.title': 'Three ways to read a fight',
    'onboarding.fightViews.m1':
      '<b>By spell</b> Click a fighter: each spell with its damage, colored by element.',
    'onboarding.fightViews.m2':
      '<b>Turn by turn</b> The "Turn" switch isolates one turn. The arrows step through the fight.',
    'onboarding.fightViews.m3':
      '<b>Armor and heals</b> The same lists, for armor given or HP restored.',
    'onboarding.fightFix.toc': 'Fix an attribution',
    'onboarding.fightFix.title': 'The log got it wrong? Fix it',
    'onboarding.fightFix.lede': 'Right-click opens the fixes. They are remembered afterwards.',
    'onboarding.fightFix.r1': 'Right-click a spell',
    'onboarding.fightFix.a1':
      'Reassign this spell and its damage to another fighter, ally or enemy. Available on the Damage statistic.',
    'onboarding.fightFix.r2': 'Right-click an ally',
    'onboarding.fightFix.b1': 'Pick their class and gender, as small icons or large portraits.',
    'onboarding.fightFix.tip':
      'Two more gestures: <b>drag a name</b> from one list to the other to fix an ally classified as an enemy (current fight only), and <b>right-click an enemy</b> to add it to tracking.',
    'onboarding.fightHistory.toc': 'Fight history',
    'onboarding.fightHistory.title': 'Every fight, archived and searchable',
    'onboarding.fightHistory.lede':
      'The last 30 fights stay in memory. With an account, the full history is kept with no limit.',
    'onboarding.fightHistory.l1': '<b>Search</b>Filter by enemy, ally or loot item.',
    'onboarding.fightHistory.l2':
      '<b>Group</b>By Day, by Origin (session or account, signed in) or by Dungeons & families.',
    'onboarding.fightHistory.l3': '<b>Collapse all</b>Collapses or expands every group at once.',
    'onboarding.fightHistory.l4':
      "<b>Outcome</b>Victory, Defeat or Interrupted. A dungeon's rooms are grouped behind the boss.",
    'onboarding.fightHistory.m1':
      '<b>An expanded fight</b> Same switches as live, loot sortable by name, quantity or rarity (victories only), XP per character.',
    'onboarding.fightHistory.m2':
      "<b>Signed in: three groupings</b> Origin mode separates the current session from the account's history.",
    'onboarding.ledger.toc': 'Purchases, trades, pact',
    'onboarding.ledger.title': 'Your kamas, tracked',
    'onboarding.ledger.lede':
      'Three automatic logs, grouped by day, with search and sorting. Signed in: "Load more" goes back by week, month or year.',
    'onboarding.ledger.m1':
      '<b>Purchases</b> A kamas loss followed by a pickup becomes a purchase. Collected Auction House sales are added too. Right-click: "+ Track" or fix the item.',
    'onboarding.ledger.m2':
      '<b>Trades</b> Kamas and items given to or received from another player. Trades between your own characters are ignored.',
    'onboarding.ledger.m3':
      '<b>Pact</b> Each pact extraction, timestamped with the list of items retrieved.',
    'onboarding.recap.toc': 'Recap',
    'onboarding.recap.title': 'Your totals, from session to year',
    'onboarding.recap.lede':
      'The Recap card is collapsed in the menu by default. Click "Session recap" to expand it.',
    'onboarding.recap.r1': 'Session',
    'onboarding.recap.a1':
      'XP, net kamas (hover for the details), wins-losses, challenges, duration, then XP per character and loot.',
    'onboarding.recap.r2': 'Day, Month, Year',
    'onboarding.recap.b1': '<b>Period</b>: with an account, aggregates your whole history.',
    'onboarding.recap.b2': '<b>Navigation</b>: ‹ › or the calendar to pick the period.',
    'onboarding.recap.b3': '<b>Detail</b>: cumulative, by dungeon and family, or by type.',
    'onboarding.chat.toc': 'Chat',
    'onboarding.chat.lede': 'Messages arrive live. Auto-scroll pauses as soon as you scroll up.',
    'onboarding.chat.l1': '<b>Channels</b>Click a channel to show or hide it.',
    'onboarding.chat.l2':
      '<b>Search</b>A word + a channel (or Global). It matches both the message and the author.',
    'onboarding.chat.l3':
      '<b>Your searches</b>A matching message is highlighted and plays a sound. Nothing is hidden.',
    'onboarding.chat.m1':
      '<b>Collapsed chat</b> When collapsed into the menu, the chat shows a count of messages matching your searches.',
    'onboarding.alerts.toc': 'Loot alerts',
    'onboarding.alerts.title': 'Never miss a drop again',
    'onboarding.alerts.lede': 'An item from your list drops: sound, message and confetti.',
    'onboarding.alerts.r1': 'The alert',
    'onboarding.alerts.a1':
      'It closes on its own after the chosen delay, or stays until you close it.',
    'onboarding.alerts.r2': 'Profile › Sound alerts',
    'onboarding.alerts.b1': '<b>Test</b>: replays the sound without waiting for a real drop.',
    'onboarding.alerts.b2': '<b>Closing</b>: Auto (delay in seconds) or Manual.',
    'onboarding.alerts.b3': '<b>Add</b>: any item, on top of the 10 defaults.',
    'onboarding.alerts.b4':
      '<b>Speaker</b>: mutes this item; the message still shows. The cross removes an added item.',
    'onboarding.identity.toc': 'Avatar & nickname',
    'onboarding.identity.title': 'Your avatar, your nickname',
    'onboarding.identity.lede': 'They show in the header and on your profile.',
    'onboarding.identity.l1': '<b>Nickname</b>Pencil to edit, Enter to confirm.',
    'onboarding.identity.l2':
      '<b>Gallery</b>MMO gallery (class portraits) or Barbottine, Hoopyon, Papetona fan art.',
    'onboarding.identity.l3': '<b>Mosaic</b>Click a portrait. Hover shows the class and gender.',
    'onboarding.layout.toc': 'Dashboard layout',
    'onboarding.layout.title': 'A dashboard that fits you',
    'onboarding.layout.lede':
      'Profile › Customization. The diagram updates with every setting, and "Reset" restores the original layout.',
    'onboarding.layout.m1': '<b>Menu position</b> Left, right, or as a strip under the header.',
    'onboarding.layout.m2':
      '<b>Goals position</b> Row at the top or bottom, column on the left or right.',
    'onboarding.layout.m3':
      '<b>History grouping</b> Fights, Purchases, Trades, Pact: one card each, or grouped as tabs (at least 2).',
    'onboarding.layout.m4':
      '<b>Composition</b> Equal split, or one featured card with the others stacked beside it.',
    'onboarding.layout.m5': '<b>Example</b> Menu and goals on the left.',
    'onboarding.layout.m6': '<b>Example</b> Equal split, goals at the bottom.',
    'onboarding.layout.tip':
      'Each card has a collapse button at the top right: it moves into the menu, and one click reopens it.',
    'onboarding.themes.toc': 'Themes & accessibility',
    'onboarding.themes.title': 'Five looks, three color profiles',
    'onboarding.themes.lede': 'Profile › Accessibility. Theme and colorblind mode combine.',
    'onboarding.themes.m1': '<b>Dark</b>',
    'onboarding.themes.m2': '<b>Slate</b>',
    'onboarding.themes.m3': '<b>Parchment</b>',
    'onboarding.themes.m4': '<b>Nordic</b>',
    'onboarding.themes.m5': '<b>High contrast</b>',
    'onboarding.themes.m6':
      '<b>Colorblind mode</b> Protanopia/deuteranopia or tritanopia: the preview shows each color before → after (win/loss, elements, rarities, channels).',
    'onboarding.roster.toc': 'Characters & accounts',
    'onboarding.roster.title': 'Declare your characters',
    'onboarding.roster.lede':
      'The app recognizes you in the log and ignores trades between your own characters.',
    'onboarding.roster.r1': 'Accounts and server',
    'onboarding.roster.a1': 'Several accounts possible, each renameable (except "Main").',
    'onboarding.roster.a2': "Pick each account's server: it feeds the header badge.",
    'onboarding.roster.a3': 'Drag and drop characters to change their order.',
    'onboarding.roster.r2': 'Add a character',
    'onboarding.roster.b1':
      'Name, class and gender. The class cannot be changed after creation: delete and recreate the character if needed.',
    'onboarding.account.toc': 'Account & sync',
    'onboarding.account.title': 'Your data, on all your devices',
    'onboarding.account.lede':
      'Signing in is optional. Without an account, everything stays in this browser.',
    'onboarding.account.r1': 'Guest',
    'onboarding.account.a1':
      'Sign in with Discord or Google, no password. "Delete this device\'s data" starts from scratch.',
    'onboarding.account.r2': 'Signed in',
    'onboarding.account.b1': 'Connected devices: revoke one or all.',
    'onboarding.account.b2':
      '"Sync now" and "Export (file)": all your data, server history included.',
    'onboarding.account.b3': 'Sign out, or delete the account.',
    'onboarding.account.b4': 'Game chat content is never sent.',
    'onboarding.account.tip':
      'Without an account too, <b>↓ Export</b> and <b>↑ Import</b> (at the top of the profile) save your settings to a JSON file.',
    'onboarding.bugReport.toc': 'Report a bug',
    'onboarding.bugReport.title': 'A bug? Send us your log',
    'onboarding.bugReport.lede':
      'Your wakfu.log is anonymized in the browser before it leaves your computer.',
    'onboarding.bugReport.r1': 'At the top of the profile',
    'onboarding.bugReport.n1': '<b>↓ Export</b> your settings to a JSON file.',
    'onboarding.bugReport.n2': '<b>↑ Import</b> an exported file.',
    'onboarding.bugReport.n3': '<b>Report a bug</b> opens the anonymization window.',
    'onboarding.bugReport.r2': 'Anonymize, then send',
    'onboarding.bugReport.n4':
      '<b>Choose wakfu.log</b>: the “wakfu-anonymous.log” copy downloads automatically.',
    'onboarding.bugReport.n5': '<b>Summary</b>: players anonymized, private messages removed.',
    'onboarding.bugReport.b1':
      'Attach the file to an e-mail describing the problem, sent to contact@wakfu-companion.com.',
    'onboarding.bugReport.tip':
      'Private messages removed; names, accounts, public chat, IPs and paths replaced. The file only leaves your computer if you send it yourself.',
    'onboarding.mobile.toc': 'On mobile',
    'onboarding.mobile.title': 'In your pocket too',
    'onboarding.mobile.lede': 'On a small screen, the dashboard switches to tabs.',
    'onboarding.mobile.m1': '<b>Tabs</b> Tracking, Fights, History, Chat, Recap.',
    'onboarding.mobile.m2': '<b>Tracking</b> Mode and search always visible.',
    'onboarding.mobile.m3': '<b>☰ menu</b> Theme, language, server, walkthrough, profile.',
    'onboarding.mobile.m4': '<b>All tabs</b> A sheet lists every card.',
    'help.recap.title': 'Recap',
    'help.recap.body':
      'Sums up your activity: XP gained, net kamas (hover for fights, Auction House sales, purchases and trades), wins-losses, challenges passed-failed and duration, then XP per character and loot.\n\nThe card is collapsed in the dashboard menu by default: one click expands it, its collapse button folds it back.\n\nWithout an account, only the current session (since the file was connected) is available.\n\nSigned in to an account, the Session/Day/Month/Year switch aggregates your whole history over the chosen period. The ‹ › arrows move to the previous or next period, and the calendar lets you pick one directly. The switch next to it shows the cumulative detail, by dungeon and monster family, or by type.',
    'help.profileIdentity.title': 'Profile > Identity',
    'help.profileIdentity.body':
      'Choose the nickname and avatar shown in the header and on your profile.\n\nEdit the nickname with the pencil: Enter confirms, Escape cancels.\n\nThe "MMO gallery" offers each class\'s portrait, male and female. The fan-art galleries (Barbottine, Hoopyon, Papetona) are loaded from Ankama\'s website.\n\nClick a portrait to pick it; hover shows the class and gender.',
    'help.profileLayout.title': 'Profile > Customization',
    'help.profileLayout.body':
      'Arrange the dashboard: the diagram updates with every setting and "Reset" restores the original layout.\n\nMenu position: vertical rail on the left or right, or a strip under the header. The menu lists collapsed cards: one click reopens one.\n\nGoals position (your trackers): row at the top or bottom, column on the left or right.\n\nHistory grouping: Fights, Purchases, Trades and Pact each get their own card, or are grouped as tabs in a "History" card (at least two checked). By default, Purchases, Trades and Pact are grouped.\n\nComposition: equal split of the cards, or one featured card with the others stacked beside it, on the side of your choice.\n\nBlock order: drag a card of the diagram onto another to swap them, or use the arrows that appear on hover.\n\nSigned in to an account, this layout syncs across your devices. On mobile, cards become tabs.',

    'footer.copyright':
      'WAKFU MMORPG: © 2012-{{year}} Ankama Studio. All rights reserved. WAKFU and ANKAMA are trademarks or registered trademarks of Ankama in France and/or other countries.\nWAKFU-COMPANION is an unofficial site with no affiliation to Ankama.',
    'footer.notice': 'Legal notice',
    'footer.privacy': 'Privacy policy',
    'footer.terms': 'Terms of use',
    'footer.build.prefix': 'Build',
    'footer.build': '{{version}} • {{date}}',
    'footer.privacyCommitments.pill': 'Privacy: our commitments',
    'footer.privacyCommitments.title': 'What Wakfu Companion does with your data',
    'footer.privacyCommitments.noTracker.title': 'No trackers',
    'footer.privacyCommitments.noTracker.body':
      'No ads, no audience measurement: the only cookies are the ones the site needs to work.',
    'footer.privacyCommitments.noAccount.title': 'No account by default',
    'footer.privacyCommitments.noAccount.body':
      'Your data stays in your browser. The wakfu.log file is never uploaded.',
    'footer.privacyCommitments.export.title': 'One-click export',
    'footer.privacyCommitments.export.body':
      'All your data in one file, from the "Sign in" tab of your profile.',
    'footer.privacyCommitments.erase.title': 'Full deletion',
    'footer.privacyCommitments.erase.body': 'Your account and its whole history, at any time.',
    'footer.privacyCommitments.readPolicy': 'Read the privacy policy ›',
    'update.available': 'A new version is available.',
    'update.reload': 'Reload',
    'update.dismiss': 'Later',
    'overlay.announcement.badge': 'New',
    'overlay.announcement.title': 'The overlay is here!',
    'overlay.announcement.text':
      'Your damage, your tracking, your live recap and much more, right on top of the game.',
    'overlay.announcement.availableOn': 'Available on',
    'overlay.announcement.and': 'and',
    'overlay.announcement.action': 'Check it out',
    'overlay.conflict.badge': 'Important',
    'overlay.conflict.title': 'wakfu.log read twice: your data is skewed',
    'overlay.conflict.text':
      'A Wakfu Companion overlay is paired with your account, and this site is also reading your <b>wakfu.log</b>. Both then send the same fights to the server: they are counted twice, which skews the data saved to your account, and therefore what the site shows you.',
    'overlay.conflict.solution':
      'The overlay already reads the file for you: you can use the site <b>without wakfu.log</b> right now.',
    'overlay.conflict.step1': 'Click <b>⇄</b> next to <b>wakfu.log</b>, at the top of the screen.',
    'overlay.conflict.step1Alt': 'Site header: wakfu.log followed by the ⇄ button (change file)',
    'overlay.conflict.step2': 'On the home screen, click <b>Continue without a log file</b>.',
    'overlay.conflict.step2Alt': '“Continue without a log file” button on the home screen',
    'overlay.conflict.step3':
      'The header then shows <b>Overlay</b>: only the overlay reads the file.',
    'overlay.conflict.step3Alt': 'Site header: Overlay instead of wakfu.log',
    'overlay.conflict.action': 'Switch to overlay mode',
    'liveTrackingBlocked.badge': 'Important',
    'liveTrackingBlocked.title': 'Live tracking blocked by Chrome',
    'liveTrackingBlocked.text':
      "A recent Chrome update prevents the site from continuously reading <b>wakfu.log</b>. The file's content at the time you dropped it has been loaded, but new fights will not show up on their own.",
    'liveTrackingBlocked.solution':
      'Until Chrome ships a fix, use the <b>overlay</b> for live tracking, or drag and drop <b>wakfu.log</b> again to load what has been added since.',
    'liveTrackingBlocked.action': 'Use the overlay',
    'liveTrackingBlocked.actionVerb': 'Use',
    'liveTrackingBlocked.collapse': 'Collapse',
    'liveTrackingBlocked.expand': 'Expand',
    'overlay.download.title': 'Desktop overlay',
    'overlay.download.intro':
      'A small app to download to your computer that shows the damage meter and your tracking right on top of the game, linked to this account.',
    'overlay.download.unsupportedMac':
      'The overlay only runs on Windows and Linux: there is no macOS version.',
    'overlay.download.unsupportedOther':
      'The overlay only runs on Windows and Linux computers: open this page on the PC you play on.',
    'overlay.download.platformLabel': 'System',
    'overlay.download.platform.windows': 'Windows',
    'overlay.download.platform.linux': 'Linux',
    'overlay.download.windowsAction': 'Download for Windows',
    'overlay.download.windowsStep1':
      'Run wakfu-companion-overlay.exe, nothing to install or unzip.',
    'overlay.download.windowsStep2':
      'If Windows shows "Windows protected your PC", click "More info" then "Run anyway".',
    'overlay.download.pairStep':
      'On first launch, the overlay shows a code: confirm it on this site to link it to your account.',
    'overlay.download.linuxCommandLabel': 'One-command install, paste it into a terminal:',
    'overlay.download.copy': 'Copy',
    'overlay.download.copied': 'Copied!',
    'overlay.download.copyTooltip': 'Copy the command',
    'overlay.download.linuxStep1':
      'The script downloads the latest version, checks its integrity, installs it in ~/.local/bin and adds it to the applications menu, without admin rights.',
    'overlay.download.linuxStep2':
      'The overlay then starts on its own; later, find it in the applications menu ("Wakfu Companion Overlay").',
    'overlay.download.linuxScriptAction': 'Download the install script',
    'overlay.download.linuxScriptTooltip':
      'The same script as the command above, run it with: sh install-wakfu-companion-overlay.sh',
    'overlay.download.linuxBinaryAction': 'Binary only',
    'overlay.download.linuxBinaryTooltip':
      'The program without installation: make it executable (chmod +x wakfu-companion-overlay, or Properties → Allow executing) then run it.',
    'overlay.download.size': '{{n}} MB',
    'overlay.download.version': 'Version {{version}}',
    'overlay.download.versionDated': 'Version {{version}}, {{date}}',
    'overlay.download.versionUnavailable': 'Version number unavailable right now',
    'overlay.download.notes': "what's new",
    'overlay.download.autoUpdate': 'The overlay then updates itself.',
    'auth.login.panelTitle': 'Sign in',
    'auth.login.panelTitleConnected': 'Sign-in',
    'auth.login.intro':
      'Sign in with Discord or Google to find your settings, characters and tracking on all your devices.',
    'auth.login.discord': 'Discord',
    'auth.login.google': 'Google',
    'auth.login.introConnected':
      'You are signed in with {{provider}}. Your settings, characters and tracking follow you on all your devices.',
    'auth.login.linked': 'Linked',
    'auth.login.consent': 'By signing in, you accept the {{terms}} and the {{privacy}}.',
    'auth.login.consentTerms': 'terms of use',
    'auth.login.consentPrivacy': 'privacy policy',
    'auth.login.guestNote':
      'Signing in is optional: without an account the app works exactly the same way and all your data stays in this browser.',

    'auth.error.cancelled': 'Sign-in cancelled.',
    'auth.error.state': 'The sign-in request expired or could not be verified. Please try again.',
    'auth.error.rateLimited': 'Too many sign-in attempts. Try again in a few minutes.',
    'auth.error.emailTakenDiscord':
      'This email address is already used by an account created with Discord. Sign in with Discord.',
    'auth.error.emailTakenGoogle':
      'This email address is already used by an account created with Google. Sign in with Google.',
    'auth.error.emailTaken':
      'This email address is already used by an account created with another provider.',
    'auth.error.generic': 'Sign-in failed. Please try again.',
    'auth.error.sync': 'Data synchronisation failed. Please try again later.',
    'auth.error.logoutUnsynced':
      "Some changes haven't reached your account yet: erasing this device's data now would lose them. Try again once synchronisation is back, or sign out without erasing.",

    'auth.account.identity': 'Identity',
    'auth.account.deviceTitle': 'This device',
    'auth.account.name': 'Display name',
    'auth.account.noName': 'Not set',
    'auth.account.email': 'Email',
    'auth.account.noEmail': 'Not provided',
    'auth.account.providers': 'Linked sign-ins',
    'auth.account.singleProviderHint':
      'An account uses a single provider: always sign in again with the one above.',
    'auth.account.sessions': 'Signed-in devices',
    'auth.account.sessionsCountOne': '{{count}} device',
    'auth.account.sessionsCountMany': '{{count}} devices',
    'auth.account.refresh': 'Refresh',
    'auth.account.sessionsLoading': 'Loading…',
    'auth.account.sessionsEmpty': 'No active session.',
    'auth.account.currentSession': 'this device',
    'auth.account.lastUsed': 'Last activity: {{date}}',
    'auth.account.revoke': 'Sign out this device',
    'auth.account.revokeAll': 'Sign out all devices',
    'auth.account.unknownDevice': 'Unknown device',
    'auth.account.data': 'My data',
    'auth.account.dataText':
      'Your settings, characters, tracking and chat filters can be saved to your account. Game chat content never leaves this device.',
    'auth.account.export': 'Export (file)',
    'auth.account.exporting': 'Preparing export…',
    'auth.account.exportTooltip':
      'Downloads a JSON file with this device’s configuration and, if you are signed in, everything your account holds on our servers: identity, sessions, full history.',
    'auth.account.exportFailed':
      'Export failed (could not reach the server). No file was produced: please try again.',
    'auth.account.syncNow': 'Sync now',
    'auth.sync.idle': 'Settings up to date on your account',
    'auth.sync.pending': 'Changes waiting to be sent',
    'auth.sync.syncing': 'Syncing…',
    'auth.sync.error': 'Sync unavailable right now — your data stays saved on this device',
    'auth.sync.lastSynced': 'last synced at {{date}}',
    'auth.sync.historyQuota':
      'History is no longer being sent: your account has reached its limit of recorded fights. Nothing is lost — new items stay queued on this device.',
    'auth.account.danger': 'Account',
    'auth.account.logout': 'Sign out',
    'auth.account.delete': 'Delete my account',
    'auth.account.deleteConfirm': 'Permanently delete the account?',
    'auth.account.logoutConfirm': 'Sign out of this browser?',
    'auth.account.logoutWipeConfirm': 'Sign out and erase the data in this browser?',
    'auth.account.revokeConfirm': 'Sign out this device?',
    'auth.account.revokeAllConfirm': 'Sign out all devices, including this one?',
    'auth.account.wipeLocal': 'Delete the data on this device',
    'auth.account.wipeLocalConfirm': 'Erase all data on this device?',
    'auth.account.wipeLocalHint':
      'Settings, characters, tracking, local history, chat filters and remembered file: the app starts from scratch on this device. No effect on any account.',
    'auth.account.logoutWipeLocal':
      'When signing out, erase my account data from this browser (profile, characters, tracking, chat filters, layout)',
    'auth.account.logoutWipeLocalHint':
      'Useful on a shared computer. By default, this data stays on this device after signing out and the app keeps working in guest mode. It stays on your account and comes back the next time you sign in.',
    'auth.account.deleteLocalToo':
      'Also erase the data on this device (settings, characters, tracking, local history, remembered file)',
    'auth.account.deleteHint':
      'Deletion permanently removes the account and all related data on the server. Data in this browser is kept — unless you enable the option above, in which case the app starts from scratch on this device.',

    'auth.migration.title': 'Your data',
    'auth.migration.uploadText': 'Do you want to save this browser’s data to your account?',
    'auth.migration.uploadAction': 'Save to account',
    'auth.migration.later': 'Later',
    'auth.migration.downloadText':
      'Your account holds saved data. Do you want to restore it on this device?',
    'auth.migration.downloadAction': 'Restore on this device',
    'auth.migration.conflictText':
      'This browser and your account both hold data. Which one do you want to keep? The other will be replaced.',
    'auth.migration.conflictHint':
      'Nothing is merged automatically: export your data to a file first if you want to keep a copy of both.',
    'auth.migration.keepLocal': 'Keep this browser’s data',
    'auth.migration.keepRemote': 'Keep the account’s data',
    'auth.migration.remoteUpdatedAt': 'Account data saved on {{date}}.',

    'legal.notice.title': 'Legal notice',
    'legal.notice.body':
      'Last updated: September 20, 2026\n\n## 1. Publisher\n\nOumbra, independent developer — personal, non-profit project. Contact: contact@wakfu-companion.com\n\n## 2. Hosting\n\nThe app and its programming interface are hosted by Cloudflare, Inc. (101 Townsend Street, San Francisco, CA 94107, USA). Account data is stored in a PostgreSQL database managed by Databricks, Inc., operator of the Neon service (160 Spear Street, Suite 1300, San Francisco, CA 94105, USA), on servers located in the United Kingdom (London region), a country recognised by the European Commission as ensuring an adequate level of protection (adequacy decision of 21 December 2025, valid until 2031). These providers may log standard technical information (IP address, user agent) under their own policies.\n\n## 3. Intellectual property\n\n"Wakfu" and all game elements (names, images, universe) are the property of Ankama Games. Wakfu Companion is neither published, hosted nor approved by Ankama and has no affiliation with that company. The item and monster icons shown come from third-party community projects (see wakassets) and the game\'s official servers, used for purely illustrative, non-commercial purposes. The desktop overlay additionally embeds interface elements, spell icons and class portraits taken from the game, which remain the property of Ankama Games and serve only to reproduce the look of the game on top of its window. Any content belonging to Ankama will be removed upon simple request, sent to the contact address below.\n\n## 4. Source code\n\nThis project is available on GitHub at github.com/oumbra/wakfu-companion.\n\n## 5. Contact\n\nFor any question about this legal notice, write to contact@wakfu-companion.com or open an issue on the GitHub repository.',
    'privacy.notice.title': 'Privacy policy',
    'privacy.notice.body':
      "Last updated: November 28, 2026\n\n## 1. Personal data\n\nWakfu Companion can be used <b>without an account</b> (the default) or <b>with an account</b>, as you prefer. Without an account, we retain no personal data: everything stays in your browser, except for the standard technical logs (IP address, user agent) our hosting providers may generate for any request, as with any website (see “Hosting” below), and the anti-abuse counting described in section 1.2 (a pseudonymised fingerprint of your IP address, for a few minutes), which applies to every visitor. With an account, the data described in section 1.2 is additionally stored on our servers. Wakfu Companion also exists as a desktop overlay (a native application for Windows and Linux, with public source code at github.com/Oumbra/wakfu-companion-overlay) that reads the same wakfu.log file and feeds the same account: what it does specifically is described in section 1.4.\n\nGame chat content is <b>never</b> sent to our servers, signed in or not: it contains messages from other players who gave no consent. Likewise, the wakfu.log file itself is never uploaded.\n\n## 1.1 Guest mode (default)\n\nYour settings, declared characters, fight history, watchlist and the reference to the selected wakfu.log file are kept only in your browser's local storage (localStorage / IndexedDB). This data never leaves your device.\nThe app reads your wakfu.log file locally, via your browser's File System Access API, to extract kamas, XP, fights and chat. This processing is entirely local: the file's content is never sent anywhere.\n\n## 1.2 Connected mode\n\nIf you choose to create an account, sign-in goes exclusively through Discord or Google: we never handle, receive or store any password. The following is then stored on our servers: your verified email address and display name as provided by the provider, your account identifier at that provider, the dates of your sessions and the browser/system used, your fight, purchase, trade and pact-extraction history (with no limit, unlike guest mode — a fight being recorded with the name, class and damage, healing and spells of every participant, allies included, hence potentially other players), plus your configuration data (profile, characters, watchlist, chat search filters, manual corrections of damage and item attribution, display preferences), synchronised automatically with your account for as long as you stay signed in. On top of this comes a “history retrieved by the overlay: yes/no” flag, set when the desktop overlay (section 1.4) confirms it has retrieved your entire online history: it is used solely to warn by email, before the online service shuts down, the accounts that have not yet retrieved their history, and it disappears with the account. A recorded trade carries the name of the character you traded with, like any transaction record; likewise, chat filters you create yourself may contain a player's name if you choose to follow their messages specifically — never the content of the messages themselves, which is never transmitted (see section 1); and your manual attribution corrections (reassigning damage or an item to another character) carry the name of the character concerned, which may be another player's. Three strictly necessary cookies are then set — the one that keeps you signed in, an anti-CSRF cookie and a temporary one for the redirect to Discord or Google — described, together with the cookie shared by all visitors, in section 2.1. To block automated sign-in attempts and the scraping of our game data reference by automated tools, our servers also count, by IP address, the requests received on the sign-in pages and on the issuance of the application token (section 2.1 — every visitor, about once every 12 hours): only a pseudonymised fingerprint of the address (a keyed, non-reversible hash) is stored in our database for a 10-minute window, never linked to your account nor used for anything else. For the same reason, history writes, statistics lookups, settings saves and the overlay's confirmation that it has retrieved your history are also counted per account (account identifier, without the IP address), in the same table and for the same 10-minute window.\n\n## 1.3 Legal bases\n\nProcessing of connected-mode data rests on two distinct grounds (Article 6 GDPR): performance of the contract formed when you create an account, for anything you explicitly ask us to keep (profile, characters, watchlist, history, chat filters); and our legitimate interest in keeping the service secure and running properly, for technical connection data (session dates, browser/system, country and browser/system of an overlay pairing request, and the temporary per-IP and per-account counting described in section 1.2) — needed to detect abuse, diagnose an incident, and let you recognise and revoke a device connected to your account. The same grounds apply to the desktop overlay (section 1.4), which is simply another way of feeding your account.\nThe names of other players that appear in your history (fight participants, trade partner) or in your chat filters and attribution corrections are processed on the basis of our legitimate interest (Article 6(1)(f) GDPR): giving you back a faithful history, like any game or transaction record. This interest is weighed against theirs: these are in-game nicknames already visible to every player present, with no chat message or any other data about them, kept only in the history of the account that met them, accessible to its holder alone and never made public. Any player may ask for their nickname to be removed by writing to contact@wakfu-companion.com (see section 6). The removed nickname is then replaced in every history and kept, on its own, in an objection list, so that no later synchronisation brings it back.\n\n## 1.4 Desktop overlay\n\nThe desktop overlay is an application you install on your computer, separate from the website, which reads the same wakfu.log file with the same parser. Only that file is read, on your computer; as with the website, chat content is never sent nor written to disk, and the file itself is never uploaded. The overlay knows neither your email address nor your password: it links to your account through a single-use pairing code, valid for 5 minutes, that you confirm on the website, then keeps a session token in your system's keychain (Credential Manager on Windows, Secret Service on Linux) or, failing that, in a local file. To help you spot a request that did not come from you, our servers keep, for the duration of that request, the country inferred by our host Cloudflare (never the IP address) and the truncated browser/system of the device that issued it: they are shown on the confirmation page, then erased when the request expires (at the latest during the daily purge). This token has the same lifetime as the site's cookie: a rolling 30 days, capped at 180 days after pairing, even if renewed (see section 5); the overlay may renew it on its own along the way (a fresh token replaces the old one, with no new pairing). That device appears among your active sessions on the “Sign in” tab of the profile and can be revoked there at any time.\nAs long as no account is paired, nothing leaves your computer. Once paired, the overlay sends to our servers what the website would record on your behalf in connected mode (see 1.2): your fights — with the name, class, damage, heals and spells of every participant, allies included, hence potentially other players —, your purchases, your trades (with the partner's name), your pact extractions, your characters, your alert settings and chat search filters, plus your watchlist counters. No telemetry or crash report is ever sent.\nAn optional turn notification (Windows only, disabled by default) captures the game window image during your fights to recognise your character's name by image comparison, locally and without text recognition: these captures are never sent; only a small image of your characters' names is kept on your computer until you delete it.\nThe overlay keeps on your computer (under %APPDATA% on Windows, ~/.config and ~/.local/share on Linux) its configuration (including the path to wakfu.log), the session token, ongoing fights (deleted when the fight ends, or at the next launch if older than 24 h), data awaiting upload while the server is unreachable, its reference-data and icon caches, and a technical log kept for 14 days, never transmitted, which contains no character name, no other player's name and no chat content (unless you enable the “detailed log” yourself to diagnose a problem: it then receives your characters' names and the file path, still without being sent). Signing out erases the token — on your computer as on our servers, where the session is deleted —, ongoing fights, watchlist counters, the name images and the log content; the “Delete local data” button (Settings tab, “Account” section, also reachable from the sign-in screen) erases everything else and closes the overlay.\nThe overlay contacts a single third-party service from your computer: GitHub (github.com), at every launch, to check whether a new version exists — without sending any identifier or version number. GitHub then receives your IP address, like any website you visit. The item, monster and spell icons displayed are served by our servers, which relay them from the wakassets community project: that project sees neither your IP address nor the list of icons you request. The overlay never contacts the game servers.\n\n## 1.5 Messages sent by email\n\nIf you write to us (question, exercise of your rights, bug report), we receive your email address and the content of your message, attachments included. They are used only to reply to you and to fix the reported issue, on the basis of our legitimate interest in providing support and keeping the service working (Article 6.1.f GDPR), and are deleted no later than 12 months after your request is resolved. The wakfu.log file attached to a bug report is anonymized in your browser before it is downloaded (\"Report a bug\" button on the profile): private messages removed, player names, IDs and technical data replaced — nothing is sent until you send it yourself.\n\n## 2. Third-party services\n\nItem, monster and type icons from the wakassets community project are served by our servers, which relay them: that project sees neither your IP address nor the list of icons you view. Only the official avatar galleries offered on the profile page, to illustrate your characters, are still loaded directly by your browser from static.ankama.com (without passing on the originating page): your browser then communicates directly with that server, which receives your IP address just like any image loaded on the web, under its own privacy policy. The desktop overlay, for its part, receives all its icons from our servers and only queries GitHub, at every launch, for updates (see 1.4). If you sign in, Discord or Google handles your request under its own privacy policy. Finally, to keep our game data reference for the site and the overlay only, the site checks at most once every 12 hours that the request comes from a browser and not from an automated tool, through Cloudflare Turnstile, a service of our host Cloudflare: it analyses technical signals from your browser, without a test to solve in most cases and without any cookie (it only keeps, in the local storage of its own domain, a technical verification token), under Cloudflare's privacy policy; our servers then set a strictly necessary technical cookie (wc_app, 12 hours, no personal data) so that you do not go through that check again.\n\n## 2.1 Cookies\n\nThe site sets at most four cookies, all strictly necessary for the service to work (technical, non-advertising, no tracking, no personal data), which exempts them from consent: wc_app (12 hours, every visitor) attests that the Turnstile check described above has been passed; __Host-wc_session (rolling 30 days, extended on each use, at most 180 days after signing in) keeps you signed in; __Host-wc_csrf (same duration) stops another site from acting on your behalf; __Host-wc_oauth_state (10 minutes) ties the redirect to Discord or Google to your browser. The two sign-in cookies can be revoked at any time from the “Sign in” tab of the profile (see also section 5 for retention periods).\n\n## 3. Hosting\n\nThe app and its programming interface are hosted by Cloudflare, Inc. (101 Townsend Street, San Francisco, CA 94107, USA). Account data is stored in a PostgreSQL database managed by Databricks, Inc., operator of the Neon service (160 Spear Street, Suite 1300, San Francisco, CA 94105, USA), on servers located in the United Kingdom (London region), a country recognised by the European Commission as ensuring an adequate level of protection (adequacy decision of 21 December 2025, valid until 2031). These providers may log standard technical information (IP address, user agent) under their own policies.\n\n## 4. Transfers outside the European Union\n\nAccount data is stored in the United Kingdom (see “Hosting” above), a country covered by a European Commission adequacy decision (21 December 2025, valid until 2031) which allows this transfer without additional safeguards; several of our providers are moreover US-based companies, which implies possible administrative access from that country. Cloudflare, Inc., Discord, Inc. and Google LLC are each certified under the EU-US Data Privacy Framework, a mechanism recognised by the European Commission as providing an adequate level of protection; Databricks, Inc. (operator of the Neon service) governs these transfers through standard contractual clauses. GitHub, Inc., a US company, receives from the desktop overlay nothing but your IP address (update check, see 1.4), under its own privacy policy.\n\n## 5. Retention periods\n\nWithout an account, your data stays in your browser until you erase it yourself (“Delete the data on this device” button on the “Sign in” tab of the profile, or clearing your browser's storage) — or, for the desktop overlay, on your computer, with the per-file durations described in section 1.4: we hold no copy of it, so there is nothing for us to retain or delete on your behalf.\n\nWith an account, your configuration data, history and session information (date, browser/system, devices paired through the overlay) are kept for as long as your account is active. An account with no activity at all for <b>12 consecutive months</b> (no sign-in on the site, no use of the paired overlay) is <b>deleted automatically</b>, together with all of this data, exactly as if you had deleted it yourself. We send no warning email: this period is the only notice, and simply signing in resets it. For accounts that exist on the date of this policy, the period runs from that date. The site's sign-in cookie and the desktop overlay's session token (see 1.2 and 1.4) both expire automatically after a rolling 30 days, extended on each use, and at the latest 180 days after the initial sign-in or pairing. The details of an overlay pairing request (country, browser/system, see 1.4) are erased when the request expires, 5 minutes later, and at the latest during the daily purge. A session that has expired, or that you have revoked, disappears from the “Sign in” tab of the profile at once, and its record (date, browser/system) is erased from our servers 30 days later. The anti-abuse counting by IP address and by account (section 1.2) is erased after a 10-minute window. The total size of your history, a single byte count used to cap the space each account takes up, is kept for as long as the account exists. In every case, deleting your account (“Sign in” tab of the profile) immediately and without delay erases all of this data, as described below.\nBy default, signing out does not erase the copy of your configuration data that this browser keeps locally — unlike the desktop overlay, which erases its own on sign-out (see 1.4). On a shared computer, turn on the “When signing out, erase my account data from this browser” option on the “Sign in” tab of the profile before signing out, or use the “Delete the data on this device” button afterwards, offered on that same page as soon as you are signed out.\n\n## 6. Your rights\n\nGDPR grants you several rights over your personal data, exercisable at any time by writing to contact@wakfu-companion.com or, where possible, directly from the app.\n<b>Right of access</b>: obtain a copy of the data concerning you. The “Export” button on the “Sign in” tab of the profile immediately downloads, in a single file, everything we hold: your configuration data (profile, characters, tracking list, chat filters, attribution corrections, display preferences), your email address and display name, your Discord or Google identifiers, your sessions (including revoked or expired ones whose record has not yet been erased), and your full history of fights, purchases, trades and pact extractions. You can also write to contact@wakfu-companion.com: we will reply within the one-month period set by the GDPR.\n<b>Right to rectification</b>: correct inaccurate data — directly from your profile for configuration data, or by writing to us for the rest.\n<b>Right to erasure</b>: delete your account and all associated data — “Delete my account” button on the “Sign in” tab of the profile.\n<b>Right to data portability</b>: retrieve your data in a reusable format — the JSON file produced by the “Export” button contains all the data listed above in a structured, commonly used and machine-readable format.\n<b>Right to restriction of processing</b> and <b>right to object</b>: write to us to request that processing be restricted, or to object to it; we will answer case by case depending on the nature of the request.\n\nWithout an account, we hold no personal data about you: you remain the sole owner of locally stored data, erasable at any time via the “Delete the data on this device” button on the “Sign in” tab of the profile (also offered, as an option, when deleting an account) or by clearing your browser's storage and, for the desktop overlay, via the “Delete local data” button (see 1.4).\n\n## 7. Questions and complaints\n\nFor any question about this privacy policy, write to contact@wakfu-companion.com or open an issue on the GitHub repository github.com/oumbra/wakfu-companion. You also have the right to lodge a complaint with the French data protection authority (CNIL), at www.cnil.fr.",

    'terms.notice.title': 'Terms of Service',
    'terms.notice.body':
      "Last updated: September 23, 2026\n\n## 1. Purpose\n\nThese terms of service (\"Terms\") govern the use of Wakfu Companion, a free web application developed as a personal, non-profit project, with no affiliation to Ankama, and of its desktop overlay (a native application for Windows and Linux, published under the MIT licence at github.com/Oumbra/wakfu-companion-overlay, hereafter “the overlay”), which links to the same account. By using the app or the overlay, you accept these Terms as well as the privacy policy.\n\n## 2. Description of the service and position regarding Ankama\n\nWakfu Companion is a strictly passive tool: it reads locally, via your browser's File System Access API, the text file (wakfu.log) that the official game client already writes to your disk, without ever connecting to it, modifying it, or interacting with the game client in any way. No in-game action is triggered or assisted by the app; no bot, macro or automation is built into it.\n\nThe overlay reads the same wakfu.log file, on your computer, and displays what it extracts on top of the game window. Like the app, it never connects to Ankama's servers, never reads the client's memory, never modifies any of its files and never plays on your behalf. Two optional features do, however, go beyond merely reading the file: the “Invite” and “Follow” shortcuts, as well as replying to a chat alert, type a command into the game chat for you (a simulated keystroke, which you trigger yourself each time); the turn notification (Windows, disabled by default) reads the game window image during a fight to recognise your character's name. None of this leaves your computer (see the privacy policy).\n\nAnkama's terms of use notably prohibit the use of bots, automation software and any unauthorised program running alongside the game, modifying game files, and using any means of connecting to the games other than those offered or accepted by Ankama. We consider that locally reading a file the game itself already produces, without connecting to or modifying it, is distinct from these practices; the two optional overlay features described above come closer to them, and you remain free not to use them. This is our own assessment, and constitutes neither an authorisation from Ankama nor a commitment on our part regarding the compliance of your use. It is your game account that is at stake, not ours: it is up to you to check Ankama's current terms of use yourself (wakfu.com) and to make sure your use of Wakfu Companion remains compliant with them.\n\n## 3. No warranty on displayed data\n\nThe statistics, item or monster names, images and other information shown come from analysing the wakfu.log file and a game data reference we maintain, on the website as in the overlay; they may contain errors or approximations, or be temporarily unavailable, especially after a game update. They are provided for purely informational purposes, with no warranty of accuracy, completeness or reliability.\n\nThis reference has two origins. Items and recipes come from the data Ankama makes available to developers under the WAKFU Data Use Licence, for personal, non-commercial use; the notice it requires appears at the bottom of every page. Monsters, monster families, dungeons and loot tables, which Ankama does not publish under that licence, were compiled by us from public information in the game itself, mainly its built-in encyclopedia. All of this data, like the game images shown, remains the property of Ankama and is corrected or removed upon its simple request (see the legal notice).\n\nWith an account, your fight history and the character profiles attached to it are kept on our servers. They reproduce game information (game recordings, character profiles) that Ankama's terms of use reserve as its property: we keep them for your use only, do not publish them, do not cross-reference them between accounts, and delete them together with your account (see the privacy policy).\n\n## 4. Limitation of liability\n\nWakfu Companion is provided \"as is\", without warranty of any kind. To the extent permitted by applicable law, we cannot be held liable for any direct or indirect damage resulting from the use or inability to use the app or the overlay, from incorrect data shown, from a service interruption, or from a consequence of your use on your game account (see section 2).\n\n## 5. Availability and evolution of the service\n\nWakfu Companion is a volunteer personal project, developed in our spare time. We reserve the right to suspend, modify or discontinue all or part of the service at any time, without notice or any obligation to maintain it. Your data remains yours: the “Export” button on the “Sign in” tab of the profile lets you save a complete copy to a file at any time (this device's configuration and, with an account, everything we hold — see the privacy policy), for as long as the app stays accessible. Should the service be permanently discontinued, we will make a reasonable effort to announce it in advance and leave you time to retrieve your account data that way. The overlay checks at every launch whether a new version exists and offers to install it; an old version may stop working with the service without notice. Its source code is published under the MIT licence, which governs its copying and modification.\n\n## 6. Minimum age\n\nGuest mode, with no account and no data transmitted — on the website as in the overlay while no account is paired —, is accessible without any age restriction. Creating an account, however, involves sharing an email address via Discord or Google (see the privacy policy): under French regulations, a minor under 15 may only create an account with the consent of a holder of parental authority.\n\n## 7. Account deletion and prohibited conduct\n\nYou can delete your account at any time from the “Sign in” tab of the profile (see the privacy policy). We reserve the right to suspend or delete an account in the event of fraudulent use, an attempt to compromise the security of the service, or a breach of these Terms.\n\n## 8. Governing law and contact\n\nThese Terms are governed by French law. For any question, write to contact@wakfu-companion.com.",

    'seo.title.main': 'Wakfu Companion — Combat Tracker, Fight History & Real-Time Tracking',
    'seo.description.main':
      'Wakfu Companion, the free companion app for Wakfu: real-time damage meter, fight history, kamas, XP, loot and chat tracking, read live from your wakfu.log in the browser.',
    'seo.title.profile': 'Profile — Wakfu Companion',
    'seo.description.profile':
      'Wakfu Companion profile: character roster, sound alerts, watchlist and display preferences.',
    'seo.title.legalNotice': 'Legal notice — Wakfu Companion',
    'seo.description.legalNotice':
      'Legal notice for Wakfu Companion: publisher, hosting, intellectual property and contact.',
    'seo.title.privacyPolicy': 'Privacy policy — Wakfu Companion',
    'seo.description.privacyPolicy':
      'Wakfu Companion privacy policy: data collected, local guest mode, optional account and your rights.',
    'seo.title.termsOfService': 'Terms of Service — Wakfu Companion',
    'seo.description.termsOfService':
      'Wakfu Companion terms of service: description of the service, position regarding Ankama, warranties and liability.',
    'nativePair.title': 'Connect the overlay',
    'nativePair.intro': 'Type the code shown by the Wakfu Companion overlay on your computer:',
    'nativePair.warning':
      'Only confirm if you just launched the Wakfu Companion overlay on your own computer yourself and this code is shown there. Never confirm a code you received in a message.',
    'nativePair.codePlaceholder': 'Overlay code',
    'nativePair.info.title': 'Pairing request details',
    'nativePair.info.loading': 'Checking the code…',
    'nativePair.info.country': 'Country',
    'nativePair.info.device': 'Device',
    'nativePair.info.age': 'Requested',
    'nativePair.info.unknown': 'Unknown',
    'nativePair.info.tor': 'Tor network',
    'nativePair.info.ageSeconds': '{{n}} s ago',
    'nativePair.info.ageMinutes': '{{n}} min ago',
    'nativePair.info.hint':
      "These details should match your computer and the moment you launched the overlay. If they don't, do not confirm.",
    'nativePair.info.unavailable':
      'Request details are unavailable right now — only confirm if you are sure you launched the overlay yourself.',
    'nativePair.errorBrowserSessionRequired':
      'This confirmation must be done from a browser signed in to your account, not from the overlay.',
    'nativePair.confirm': 'Confirm',
    'nativePair.confirming': 'Connecting…',
    'nativePair.success': 'Overlay connected! You can close this page.',
    'nativePair.errorInvalid':
      'This code is invalid, expired, or already used — restart pairing from the overlay.',
    'nativePair.errorGeneric': 'Something went wrong, try again.',
    'nativePair.loginPrompt': 'Sign in to confirm the pairing.',
    'nativePair.errorRateLimited': 'Too many attempts — wait a few minutes before trying again.',
  },
  es: {
    'date.today': 'Hoy',
    'date.yesterday': 'Ayer',
    'date.dayBeforeYesterday': 'Anteayer',
    'setup.dropTitle': 'ARRASTRA « wakfu.log » AQUÍ',
    'setup.dropSub': 'o haz clic para explorar tus archivos',
    'setup.hint.button': 'Consejo',
    'setup.hint.tooltip': '¿Dónde encontrar este archivo?',
    'setup.hint.alt':
      'Captura de pantalla del explorador de archivos que muestra la ubicación del archivo wakfu.log',
    'setup.pathLabel': 'Ruta por defecto:',
    'setup.reconnect.label': 'Archivo conectado anteriormente:',
    'setup.reconnect.button': 'Reconectar',
    'setup.reconnect.warning':
      'El navegador exige una confirmación cada vez que se abre, por razones de seguridad.',
    'setup.reconnect.chooseOther': 'Elegir otro archivo',
    'setup.unsupported.message':
      'Este navegador no puede leer wakfu.log de forma continua. Usa uno de los navegadores compatibles a continuación.',
    'setup.unsupported.download': 'Descargar',
    'setup.why.link': '¿Por qué?',
    'setup.why.body':
      'Wakfu Companion necesita leer tu archivo wakfu.log de forma continua, a medida que el juego añade nuevas líneas, para mostrar tus daños, botín y chat en tiempo real.<br>Un selector de archivos normal solo captura una instantánea fija en el momento de la selección y nunca detectaría las líneas añadidas después. Solo la <a href="https://developer.mozilla.org/en-US/docs/Web/API/File_System_API" target="_blank">API File System Access</a> del navegador puede mantener una conexión activa con el archivo en tu disco — actualmente solo está disponible en navegadores basados en Chromium (Chrome, Edge, Opera...), de ahí la lista de navegadores compatibles.<br>Ningún dato se envía a ningún sitio: la lectura se realiza totalmente en local, en tu navegador.',
    'setup.mobileSkip.button': 'Continuar sin archivo de log',
    'setup.mobileSkip.loginPrompt':
      'Inicia sesión con Discord o Google para continuar sin archivo de log — tus personajes y tu seguimiento seguirán accesibles desde tu cuenta.',
    'setup.mobileSkip.simulatedFileName': 'Sin archivo de log',
    'setup.overlaySkip.calloutTooltip':
      '¿Usas Wakfu Overlay? Ya lee wakfu.log por ti: continúa sin archivo.',
    'setup.overlaySkip.simulatedFileName': 'Overlay',

    'app.goHome': 'Volver al inicio',
    'app.reset': 'Reiniciar',
    'app.confirmReset': '¿Reiniciar la sesión?',
    'app.changeFile': 'Cambiar archivo',
    'app.menu': 'Menú',
    'app.theme': 'Tema',
    'app.themeDark': 'Tema oscuro',
    'app.themeLight': 'Tema claro',
    'app.language': 'Idioma',
    'app.gameServerUnset': 'No especificado',
    'app.gameServerUnsetTooltip': 'Servidor de juego sin definir',
    'app.gameServerFromCharacter': 'Servidor deducido del personaje {{name}}',
    'app.catalogUnavailable':
      'Catálogo Ankama no disponible: los nombres e iconos de objetos/monstruos no se reconocen por ahora.',
    'app.loading': 'Cargando...',

    'damageMeter.header': 'Combate en curso',
    'damageMeter.combatInfo': 'Información de combate',
    'damageMeter.allies': 'Aliados',
    'damageMeter.enemies': 'Enemigos',
    'damageMeter.emptyAllies': 'Ningún aliado ha infligido daño todavía.',
    'damageMeter.emptyEnemies': 'Ningún enemigo ha infligido daño todavía.',
    'damageMeter.emptyCharactersHistory': 'Ningún personaje infligió daño.',
    'damageMeter.emptyEnemiesHistory': 'Ningún enemigo infligió daño.',
    'damageMeter.statDamage': 'Daño',
    'damageMeter.statArmor': 'Armadura',
    'damageMeter.statHeal': 'Curación',
    'damageMeter.emptyAlliesArmor': 'Ningún aliado ha dado armadura todavía.',
    'damageMeter.emptyEnemiesArmor': 'Ningún enemigo ha dado armadura todavía.',
    'damageMeter.emptyCharactersHistoryArmor': 'Ningún personaje dio armadura.',
    'damageMeter.emptyEnemiesHistoryArmor': 'Ningún enemigo dio armadura.',
    'damageMeter.emptyAlliesHeal': 'Ningún aliado ha curado todavía.',
    'damageMeter.emptyEnemiesHeal': 'Ningún enemigo ha curado todavía.',
    'damageMeter.emptyCharactersHistoryHeal': 'Ningún personaje curó.',
    'damageMeter.emptyEnemiesHistoryHeal': 'Ningún enemigo curó.',
    'damageMeter.noFight': 'Ningún combate detectado por el momento.',
    'damageMeter.won': 'Victoria',
    'damageMeter.lost': 'Derrota',
    'damageMeter.interrupted': 'Interrumpido',
    'damageMeter.interruptedHint':
      'El juego se cerró durante este combate: no se registró ningún final de combate (ni victoria ni derrota).',
    'damageMeter.breach': 'Brecha',
    'damageMeter.ultimateBreach': 'Brecha última',
    'damageMeter.combatTab': 'Combate {{n}}',
    'damageMeter.turns': 'turnos',
    'damageMeter.minutes': 'min',
    'damageMeter.seconds': 'seg.',
    'damageMeter.loot': 'Botín',
    'damageMeter.noLoot': 'Ningún botín recogido.',
    'damageMeter.lootSearchPlaceholder': 'Buscar un objeto...',
    'damageMeter.lootSearchClear': 'Borrar la búsqueda',
    'damageMeter.trackHint': 'Clic derecho para seguir',
    'damageMeter.classHint': 'Clic derecho para cambiar la clase/sexo',
    'damageMeter.sortName': 'Nombre',
    'damageMeter.sortQuantity': 'Cantidad',
    'damageMeter.sortRarity': 'Rareza',
    'damageMeter.koTitle': 'KO',
    'damageMeter.fledTitle': 'Huyó',
    'damageMeter.classOf': '{{#if name}}Clase de {{name}}{{else}}Clases{{/if}}',
    'damageMeter.reassignHint': 'Clic derecho para reasignar',
    'damageMeter.reassignTitle': 'Reasignar {{spell}}',
    'damageMeter.reassignEmpty': 'No hay otra entidad disponible.',
    'damageMeter.viewCumulative': 'Acumulado',
    'damageMeter.viewTurn': 'Turno',
    'damageMeter.turnLabel': 'Turno {{n}}',
    'damageMeter.prevTurn': 'Turno anterior',
    'damageMeter.nextTurn': 'Turno siguiente',
    'items.interactTitle': 'Interactuar',
    'items.interactTooltip': 'Clic derecho para interactuar',
    'items.correctableTooltip': 'Clic para corregir',
    'items.doubtfulLootTooltip':
      'Procedencia no confirmada: este objeto no forma parte del botín conocido de los monstruos de este combate.',
    'items.follow': 'Seguir',
    'items.alreadyWatched': 'Ya seguido',
    'items.modifyQuantity': 'Modificar',
    'items.quantityDecrease': 'Disminuir la cantidad',
    'items.quantityIncrease': 'Aumentar la cantidad',
    'items.unknown': 'Objeto desconocido',
    'classPicker.showIcons': 'Iconos pequeños',
    'classPicker.showPortraits': 'Retratos grandes',
    'classPicker.showMale': 'Mostrar iconos masculinos',
    'classPicker.showFemale': 'Mostrar iconos femeninos',
    'damageMeter.items': 'objeto(s)',
    'damageMeter.experience': 'Experiencia',

    'tracker.header': 'Seguimiento',
    'tracker.searchPlaceholder': 'Nombre del enemigo o del recurso a seguir...',
    'tracker.add': 'Añadir',
    'tracker.empty': 'Añade un enemigo o un recurso a seguir.',
    'tracker.remove': 'Quitar',
    'tracker.reset': 'Reiniciar a cero',
    'tracker.bulkDeleteStart': 'Eliminación múltiple',
    'tracker.bulkDeleteExit': 'Salir de la selección',
    'tracker.bulkDeleteConfirm': 'Eliminar ({{count}})',
    'tracker.bulkDeleteAllConfirm': 'Eliminar todo',
    'tracker.bulkDeleteCheckboxTooltip': 'Seleccionar',
    'tracker.countUpMode': 'Incremental',
    'tracker.countDownMode': 'Cuenta atrás',
    'tracker.countdownTargetHint': 'Valor inicial de la cuenta atrás',
    'tracker.countdownTargetDecrease': 'Disminuir el objetivo',
    'tracker.countdownTargetIncrease': 'Aumentar el objetivo',
    'tracker.countdownProgressTooltip': '{{mode}} · {{percent}}%',
    'tracker.countdownTargetLocked': 'Objetivo fijado al crearlo',
    'tracker.countdownAlertTitle': '¡Contador a cero!',
    'tracker.goalMode': 'Objetivo',
    'tracker.goalTargetHint': 'Cantidad a alcanzar para el objetivo',
    'tracker.goalAlertTitle': '¡Objetivo alcanzado!',
    'tracker.monsters': 'Monstruos',
    'tracker.items': 'Objetos',
    'tracker.confirmDelete': '¿Quitar?',
    'tracker.confirmYes': 'Sí',
    'tracker.confirmNo': 'No',
    'tracker.closeSearch': 'Cerrar',
    'tracker.recipeTooltip': 'Seguir los objetos de la receta',
    'tracker.recipeModalTitle': 'Seguir los objetos de la receta',
    'tracker.recipeQuantityLabel': 'Cantidad',
    'tracker.recipeConfirm': 'Confirmar',
    'tracker.recipeNestTooltip': 'Seguir los ingredientes de este objeto en lugar del objeto en sí',
    'itemCategory.equipment': 'Equipamiento',
    'itemCategory.resources': 'Recursos',
    'itemCategory.sublimations': 'Sublimaciones',
    'itemCategory.harvests': 'Cosechas',
    'itemCategory.havenBag': 'Guarida',
    'itemCategory.cosmetics': 'Cosméticos',
    'itemCategory.craft': 'Craft',
    'itemCategory.misc': 'Varios',
    'itemCategory.monsters': 'Monstruos',
    'wakfuAutocomplete.allCategories': 'Todo',
    'wakfuAutocomplete.noResultInCategory': 'Sin resultados en esta categoría',

    'history.header': 'Historial',
    'history.tabCombats': 'Combates',
    'history.splitCombatsHeader': 'Combates',
    'history.collapseHint': 'Contraer',
    'history.expandHint': 'Expandir',
    'history.search.placeholder': 'Buscar un enemigo, un aliado, un objeto...',
    'history.search.clear': 'Borrar la búsqueda',
    'history.search.empty': 'Ningún combate coincide con esta búsqueda.',
    'history.group.day': 'Día',
    'history.group.origin': 'Origen',
    'history.group.type': 'Mazmorras y familias',
    'history.group.session': 'Sesión actual',
    'history.group.account': 'Historial de la cuenta',
    'history.group.otherType': 'Otros combates',
    'history.group.fightCount': '{{count}} combate',
    'history.group.fightCountPlural': '{{count}} combates',
    'history.group.dungeonCount': '{{count}} mazmorra',
    'history.group.dungeonCountPlural': '{{count}} mazmorras',
    'history.group.collapseAll': 'Contraer todo',
    'history.group.expandAll': 'Expandir todo',
    'history.source.error': 'Historial de la cuenta no disponible',
    'history.source.loadMore': 'Cargar más',
    'history.source.loadRange': 'Elegir el alcance de la carga',
    'history.source.loadWeek': '1 semana',
    'history.source.loadMonth': '1 mes',
    'history.source.loadYear': '1 año',

    'purchases.header': 'Compras',
    'purchases.searchPlaceholder': 'Buscar un objeto o una fecha...',
    'purchases.empty': 'Ninguna compra registrada.',
    'purchases.sortNewestFirst': 'Más reciente primero',
    'purchases.sortOldestFirst': 'Más antiguo primero',
    'purchases.hdvSource': 'Casa de subastas',
    'purchases.reassignLines': 'Líneas a reasignar',
    'purchases.reassignNoSelection': 'Seleccione al menos una línea',

    'trades.header': 'Intercambios',
    'trades.searchPlaceholder': 'Buscar un objeto, una fecha o un personaje...',
    'trades.empty': 'Ningún intercambio registrado.',
    'pacts.header': 'Pacto',
    'pacts.searchPlaceholder': 'Buscar un objeto o una fecha...',
    'pacts.empty': 'Ninguna extracción de pacto registrada.',
    'pacts.emptyLoot': 'Ningún objeto de pacto por ahora.',
    'trades.acquired': 'Adquiridos',
    'trades.given': 'Cedidos',
    'trades.kamas': 'Kamas',

    'profile.button': 'Perfil',
    'profile.title': 'Mi perfil',
    'profile.back': 'Volver',
    'profile.exportData': 'Exportar mis datos',
    'profile.importData': 'Importar datos',
    'bugReport.open': 'Informar de un error',
    'bugReport.title': 'Informar de un error',
    'bugReport.intro':
      'Para ayudarnos a corregir un error, envíanos tu archivo wakfu.log anonimizado. Contiene todo lo necesario para reproducir el problema, sin tus datos personales.',
    'bugReport.step1':
      'Elige tu archivo wakfu.log a continuación: se descarga automáticamente una copia anonimizada, «{{fileName}}».',
    'bugReport.step2':
      'Adjúntala a un correo que describa el problema (qué estabas haciendo, qué esperabas, la hora aproximada) y envíalo a',
    'bugReport.removedTitle': 'Qué se elimina o se sustituye:',
    'bugReport.removedPrivate': 'los mensajes privados, eliminados por completo;',
    'bugReport.removedNames':
      'los nombres de jugador, identificadores de personaje y cuentas Ankama, sustituidos por «Anonyme-…»;',
    'bugReport.removedChat':
      'el contenido de los mensajes de chat público, sustituido por texto neutro;',
    'bugReport.removedTechnical':
      'el token de conexión, el nombre de usuario de tu ordenador, tu dirección IP local y las direcciones de correo.',
    'bugReport.localOnly':
      'La anonimización se hace por completo en tu navegador: tu archivo no se envía a ningún sitio.',
    'bugReport.pickFile': 'Elegir wakfu.log y anonimizar',
    'bugReport.done':
      '«{{fileName}}» descargado: {{players}} jugador(es) anonimizado(s), {{privateMessages}} mensaje(s) privado(s) eliminado(s).',
    'bugReport.failed':
      'No se puede leer este archivo. Comprueba que sea wakfu.log e inténtalo de nuevo.',
    'profile.importError': 'Archivo inválido: no es una exportación de Wakfu Companion.',
    'profile.noPseudo': 'Ningún apodo definido',
    'profile.editPseudo': 'Editar apodo',
    'profile.pseudoPlaceholder': 'Tu apodo...',
    'profile.avatarLabel': 'Avatar',
    'profile.avatarDesc': 'Personaliza tu apodo y el avatar mostrado en la aplicación.',
    'profile.avatarGalleryMmo': 'Galería MMO',
    'profile.avatarGalleryBarbottine': 'Fan-Art - Barbottine',
    'profile.avatarGalleryHoopyon': 'Fan-Art - Hoopyon',
    'profile.avatarGalleryPapetona': 'Fan-Art - Papetona',
    'profile.avatarFanartCredit':
      '¡Todos los avatares están disponibles para personalizar las cuentas Ankama, gracias a ellos!',
    'profile.avatarFanartLinkLabel': 'Ver todos los avatares en mi cuenta Ankama',
    'profile.dashboardLayout.title': 'Disposición del panel',
    'profile.dashboardLayout.desc':
      'Elige la posición del menú, de los objetivos, del chat, de los combates, de las compras, de los intercambios, o cómo agruparlos en una sola tarjeta de historial.',
    'profile.dashboardLayout.reset': 'Restablecer',
    'profile.dashboardLayout.defaultBadge': 'Ajuste por defecto',
    'profile.dashboardLayout.summaryMenu': 'Menú: {{value}}',
    'profile.dashboardLayout.summaryKpi': 'Objetivos: {{value}}',
    'profile.dashboardLayout.summaryBodyEqualOne': 'Reparto igual (1 vista)',
    'profile.dashboardLayout.summaryBodyEqualMany': 'Reparto igual ({{count}} vistas)',
    'profile.dashboardLayout.summaryBodyFocus': 'Destacado — {{target}}',
    'profile.dashboardLayout.summaryBodyFocusFallback':
      '(repliegue automático hasta que {{target}} esté disponible)',
    'profile.dashboardLayout.summaryBodyEmpty': 'ninguna vista visible',
    'profile.dashboardLayout.menuTitle': 'Posición del menú',
    'profile.dashboardLayout.menuDesc':
      'El riel de navegación recorre un borde de la pantalla, o se pliega bajo la cabecera.',
    'profile.dashboardLayout.menu.left.name': 'Izquierda',
    'profile.dashboardLayout.menu.left.desc': 'Riel vertical a lo largo del borde izquierdo.',
    'profile.dashboardLayout.menu.right.name': 'Derecha',
    'profile.dashboardLayout.menu.right.desc': 'Riel vertical a lo largo del borde derecho.',
    'profile.dashboardLayout.menu.topLeft.name': 'Arriba · alineado a la izquierda',
    'profile.dashboardLayout.menu.topLeft.desc':
      'Barra horizontal bajo la cabecera, iconos a la izquierda.',
    'profile.dashboardLayout.menu.topRight.name': 'Arriba · alineado a la derecha',
    'profile.dashboardLayout.menu.topRight.desc':
      'Barra horizontal bajo la cabecera, iconos a la derecha.',
    'profile.dashboardLayout.kpiTitle': 'Posición de los objetivos',
    'profile.dashboardLayout.kpiDesc':
      'Los objetivos son la lista que tú mismo creas (monstruos, objetos a vigilar) — nunca un panel aparte.',
    'profile.dashboardLayout.kpi.top.name': 'Fila, arriba',
    'profile.dashboardLayout.kpi.top.desc': 'Barra horizontal encima de los paneles.',
    'profile.dashboardLayout.kpi.bottom.name': 'Fila, abajo',
    'profile.dashboardLayout.kpi.bottom.desc': 'Barra horizontal debajo de los paneles.',
    'profile.dashboardLayout.kpi.left.name': 'Columna, a la izquierda',
    'profile.dashboardLayout.kpi.left.desc': 'Lista vertical, práctica con muchos objetivos.',
    'profile.dashboardLayout.kpi.right.name': 'Columna, a la derecha',
    'profile.dashboardLayout.kpi.right.desc':
      'La misma lista vertical, a lo largo del borde derecho.',
    'profile.dashboardLayout.historyTitle': 'Agrupación del historial',
    'profile.dashboardLayout.historyDesc':
      'Por defecto, Compras, Intercambios y Pacto están agrupados en «Historial» y Combates tiene su propia tarjeta. Marca al menos dos para formar un bloque Historial.',
    'profile.dashboardLayout.historyOn': 'Agrupada en «Historial».',
    'profile.dashboardLayout.historyOff': 'Su propia tarjeta.',
    'profile.dashboardLayout.historyGroupNeedsTwo': 'Marca al menos 2 para agruparlas.',
    'profile.dashboardLayout.historySplitSummaryOne': '→ 1 tarjeta de historial: {{names}}',
    'profile.dashboardLayout.historySplitSummaryMany':
      '→ {{count}} tarjetas de historial: {{names}}',
    'profile.dashboardLayout.orderTitle': 'Orden de los bloques',
    'profile.dashboardLayout.orderDesc':
      'Arrastra una tarjeta sobre otra para intercambiar su posición, o usa las flechas que aparecen al pasar el cursor. En modo destacado, solo las tarjetas secundarias (apiladas al lado) pueden cambiar de orden entre sí — la tarjeta destacada se elige justo arriba.',
    'profile.dashboardLayout.orderHint':
      'Esta vista previa muestra todas las tarjetas activas, incluso las que ahora mismo están plegadas en el panel real.',
    'profile.dashboardLayout.bodyTitle': 'Composición del cuerpo',
    'profile.dashboardLayout.bodyDesc': 'Lo que queda una vez colocados el menú y los objetivos.',
    'profile.dashboardLayout.body.equal.name': 'Reparto igual',
    'profile.dashboardLayout.body.equal.desc':
      'Todas las tarjetas visibles con el mismo formato, nunca más de 2 columnas.',
    'profile.dashboardLayout.body.focus.name': 'Destacar',
    'profile.dashboardLayout.body.focus.desc':
      'Una tarjeta ocupa la mayor parte del espacio, las demás se reparten el resto por igual.',
    'profile.dashboardLayout.focusTargetLabel': 'Vista a destacar',
    'profile.dashboardLayout.focusTargetHint':
      'Si la vista elegida no está visible, se aplica el reparto igual hasta que vuelva a estarlo.',
    'profile.dashboardLayout.focusSideLabel': 'Lado de las demás secciones',
    'profile.dashboardLayout.focusSide.left': 'Secciones a la izquierda',
    'profile.dashboardLayout.focusSide.right': 'Secciones a la derecha',
    'profile.dashboardLayout.slot.menu': 'Menú',
    'profile.dashboardLayout.slot.kpi': 'Objetivos',
    'profile.dashboardLayout.slot.histCombats': 'Combates',
    'profile.dashboardLayout.slot.purchases': 'Compras',
    'profile.dashboardLayout.slot.trades': 'Intercambios',
    'profile.dashboardLayout.slot.pacts': 'Pacto',
    'profile.dashboardLayout.slot.chat': 'Chat',
    'profile.dashboardLayout.slot.recap': 'Resumen de sesión',
    'profile.dashboardLayout.slot.histGroupFull': 'Historial',
    'profile.dashboardLayout.slot.histGroupLegend': 'Historial (agrupado)',
    'profile.dashboardLayout.slot.histGroupPartial': 'Historial ({{parts}})',
    'profile.themeLabel': 'Tema',
    'profile.themeHint':
      'Elige la apariencia de la aplicación: oscuro, o una de las 4 variantes claras.',
    'profile.themeDark': 'Oscuro',
    'profile.themeA': 'Pizarra',
    'profile.themeB': 'Pergamino',
    'profile.themeC': 'Nórdico',
    'profile.themeD': 'Alto contraste',
    'profile.colorblindLabel': 'Modo daltónico',
    'profile.colorblindOff': 'Desact.',
    'profile.colorblindRedGreen': 'Protanopia y Deuteranopia',
    'profile.colorblindRedGreenShort': 'Prot./Deut.',
    'profile.colorblindTritanopia': 'Tritanopia',
    'profile.colorblindTritanopiaShort': 'Trit.',
    'profile.colorblindHint':
      'Corrige los colores sensibles (victoria/derrota, daño elemental) según el tipo de daltonismo elegido.',
    'profile.colorblindSwatchEarth': 'Tierra',
    'profile.colorblindSwatchWater': 'Agua',
    'profile.colorblindSwatchLight': 'Luz',
    'profile.colorblindSwatchCommon': 'Rareza común',
    'profile.colorblindSwatchRare': 'Rareza rara',
    'profile.colorblindSwatchMythical': 'Rareza mítica',
    'profile.colorblindSwatchLegendary': 'Rareza legendaria',
    'profile.colorblindSwatchRelic': 'Rareza reliquia',
    'profile.colorblindSwatchMemory': 'Rareza recuerdo',
    'profile.colorblindSwatchEpic': 'Rareza épica',
    'profile.tabAvatar': 'Avatar',
    'profile.tabColorblind': 'Daltonismo',
    'profile.tabAlerts': 'Alertas',
    'profile.tabCharacters': 'Personajes',
    'profile.tabConnection': 'Inicio de sesión',
    'profile.tabListTooltip': 'Todas las pestañas',
    'profile.railIdentity': 'Identidad',
    'profile.railCustomization': 'Personalización',
    'profile.railAccessibility': 'Accesibilidad',
    'profile.railSoundAlerts': 'Alertas sonoras',
    'profile.railCollapse': 'Contraer',
    'profile.railExpand': 'Expandir',
    'profile.soundItemsLabel': 'Alerta',
    'profile.alertsDesc':
      'Objetos que activan una alerta sonora y un aviso en pantalla al recogerlos.',
    'profile.testSound': 'Probar el sonido de la alerta',
    'profile.soundItemPlaceholder': 'Añadir un objeto para vigilar…',
    'profile.followedItemsLabel': 'Objetos vigilados',
    'profile.soundOn': 'Sonido activado',
    'profile.soundOff': 'Sonido desactivado (mensaje conservado)',
    'profile.lootAlertTitle': '¡Objeto obtenido!',
    'profile.closeToast': 'Cerrar',
    'profile.lootAlertSoundBlocked':
      'Sonido bloqueado por el navegador: haz clic en la página para activarlo.',
    'profile.alertTimingLabel': 'Cierre de la alerta',
    'profile.secondsUnit': 'seg.',
    'profile.autoCloseLabel': 'Auto',
    'profile.manualCloseLabel': 'Manual',
    'profile.manualCloseTooltip': 'El aviso solo se cerrará al pulsar el botón ×.',
    'profile.autoCloseTooltipSingular':
      'El aviso se cerrará automáticamente después de {{seconds}} segundo.',
    'profile.autoCloseTooltipPlural':
      'El aviso se cerrará automáticamente después de {{seconds}} segundos.',
    'profile.rosterLabel': 'Personajes',
    'profile.rosterDesc':
      'Declara tus personajes para distinguirlos de los enemigos en el seguimiento y calcular tus ganancias por cuenta.',
    'profile.rosterEmptyState':
      'Aún no hay personajes en esta cuenta — añade uno arriba para verlo en el seguimiento.',
    'profile.gameServerNone': 'Ninguno',
    'profile.rosterAddAccount': 'Añadir una cuenta',
    'profile.rosterEmpty': 'Ninguna cuenta declarada.',
    'profile.rosterAccountPlaceholder': 'Nombre de la cuenta...',
    'profile.rosterRemoveAccount': 'Eliminar esta cuenta',
    'profile.rosterRenameAccount': 'Renombrar esta cuenta',
    'profile.rosterAccountNameLabel': 'Nombre de la cuenta',
    'profile.rosterAccountServerLabel': 'Servidor',
    'profile.rosterAddCharacter': 'Añadir un personaje',
    'profile.rosterCharacterNamePlaceholder': 'Nombre del personaje...',
    'profile.rosterPickClass': 'Elegir la clase',
    'profile.rosterDefaultAccountLabel': 'Principal',
    'profile.rosterUnnamedAccount': 'Cuenta {{index}}',
    'profile.rosterRenameCharacter': 'Renombrar este personaje',
    'profile.rosterRemoveCharacter': 'Eliminar este personaje',
    'profile.confirmRemoveAccount': '¿Eliminar esta cuenta?',
    'profile.confirmDeleteCharacter': '¿Eliminar este personaje?',
    'profile.rosterViewList': 'Vista de lista',
    'profile.rosterViewGrid': 'Vista de cuadrícula',
    'profile.rosterCharacterCountOne': '{{n}} Personaje',
    'profile.rosterCharacterCountMany': '{{n}} Personajes',

    'chat.header': 'Chat',
    'chat.collapseHint': 'Contraer',
    'chat.expandHint': 'Expandir',
    'chat.filtersToggle': 'Filtros',
    'chat.filterPlaceholder': 'Filtrar mensajes...',
    'chat.filterChannelGlobal': 'Global',
    'chat.empty': 'Aún no hay mensajes.',
    'chat.scrollToBottom': 'Ir abajo',
    'chat.channel.proximite': 'Cercanía',
    'chat.channel.groupe': 'Grupo',
    'chat.channel.guilde': 'Gremio',
    'chat.channel.recrutement': 'Reclutamiento',
    'chat.channel.commerce': 'Comercio',
    'chat.channel.communaute': 'Comunidad',

    'sessionRecap.title': 'Resumen de sesión',
    'sessionRecap.titleGeneric': 'Resumen',
    'sessionRecap.duration': 'Duración',
    'sessionRecap.kamas': 'Kamas',
    'sessionRecap.earned': 'Ganado',
    'sessionRecap.spent': 'Gastado',
    'sessionRecap.xpByCharacter': 'Experiencia',
    'sessionRecap.noXp': 'Ninguna XP registrada por el momento.',
    'sessionRecap.combats': 'Combates',
    'sessionRecap.wins': 'Victoria',
    'sessionRecap.losses': 'Derrota',
    'sessionRecap.challenges': 'Desafíos',
    'sessionRecap.challengePassed': 'Superado',
    'sessionRecap.challengeFailed': 'Fallido',
    'sessionRecap.showMore': 'Mostrar más',
    'sessionRecap.showLess': 'Mostrar menos',
    'sessionRecap.lootSearchPlaceholder': 'Buscar un objeto…',
    'sessionRecap.period.session': 'Sesión',
    'sessionRecap.period.day': 'Día',
    'sessionRecap.period.month': 'Mes',
    'sessionRecap.period.year': 'Año',
    'sessionRecap.period.loading': 'Cargando…',
    'sessionRecap.period.error': 'No se pudieron cargar estas estadísticas.',
    'sessionRecap.period.kamasFromCombat': 'Combates',
    'sessionRecap.period.kamasFromHdvSales': 'Casa de subastas',
    'sessionRecap.period.kamasSpentOnPurchases': 'Compras',
    'sessionRecap.period.kamasTradesAcquired': 'Intercambios recibidos',
    'sessionRecap.period.kamasTradesGiven': 'Intercambios entregados',
    'sessionRecap.period.prev': 'Período anterior',
    'sessionRecap.period.next': 'Período siguiente',
    'sessionRecap.period.noDungeon': 'Sin mazmorra',
    'sessionRecap.period.noDungeons': 'Ningún combate en este período.',
    'sessionRecap.period.noFamily': 'Familia desconocida',
    'sessionRecap.period.otherFamily': 'Otros',
    'sessionRecap.period.familiesSection': 'Familias',
    'sessionRecap.period.pickDate': 'Elegir una fecha',
    'sessionRecap.period.dungeonType.twoRooms': 'Mazmorra de 2 salas',
    'sessionRecap.period.dungeonType.threeRooms': 'Mazmorra de 3 salas',
    'sessionRecap.period.dungeonType.fourRooms': 'Mazmorra de 4 salas',
    'sessionRecap.period.dungeonType.threePlayers': 'Mazmorra de 3 jugadores',
    'sessionRecap.period.dungeonType.ultimateBoss': 'Jefe definitivo',
    'sessionRecap.period.dungeonType.breach': 'Brecha',
    'sessionRecap.period.dungeonType.ultimateBreach': 'Brecha definitiva',
    'sessionRecap.period.dungeonType.arcade': 'Mazmorra arcade',
    'sessionRecap.period.dungeonTiles': 'Mazmorras',
    'sessionRecap.detail.cumulative': 'Acumulado',
    'sessionRecap.detail.byGroup': 'Mazmorra y Familia',
    'sessionRecap.detail.byType': 'Tipo',

    'help.tooltip': '¿Cómo funciona?',
    'help.combat.title': 'Combate en curso',
    'help.combat.body':
      'El combate en curso aparece al principio de la tarjeta Combates, leído en tiempo real en wakfu.log. Varios combatientes con el mismo nombre (p. ej. enemigos idénticos) se numeran #1, #2… para distinguirlos.\n\nCon combates simultáneos (varias cuentas), las pestañas «Combate 1, Combate 2…» permiten elegir cuál mostrar.\n\nEl interruptor Acumulado/Turno alterna entre el total del combate y el detalle de un turno concreto, navegable con ‹ › o las flechas del teclado. El interruptor Daño/Armadura/Curación cambia la estadística mostrada. La barra de color bajo cada nombre representa su parte del total.\n\nHacer clic en un nombre despliega el detalle por hechizo y elemento.\n\nArrastrar y soltar un nombre de una lista a otra corrige un aliado o enemigo mal clasificado.\n\nClic derecho en un aliado: cambiar su clase/sexo mostrado.\nClic derecho en un enemigo: añadirlo al seguimiento.\nClic derecho en una línea de hechizo (estadística Daño): reasignar ese ataque y su daño a otro combatiente, si la atribución automática falló.\n\nUn clic en la cabecera «Combate en curso» la pliega; su insignia indica el número de combates activos.',
    'help.tracker.title': 'Seguimiento',
    'help.tracker.body':
      'Lleva un contador por cada objeto o enemigo añadido, que avanza automáticamente con cada recogida o victoria. La carga inicial del archivo no cuenta: solo las líneas nuevas hacen avanzar los contadores.\n\nEl botón + abre una búsqueda (objetos Y enemigos); en móvil, está siempre visible.\n\nEl interruptor de modo elige entre incremental (empieza en 0, sube sin límite), cuenta atrás (empieza en el objetivo, baja hasta 0 y luego lanza una alerta) y objetivo (empieza en 0, sube hasta el objetivo y luego lanza una alerta). Las fichas de 10 a 1000 se suman al objetivo (Alt+clic para restar). El objetivo se fija al crearlo.\n\nEl icono de receta (objetos con una receta de oficio conocida) crea en un clic una cuenta atrás por cada ingrediente, multiplicada por la cantidad deseada — incluidos los ingredientes que tienen a su vez receta, anidables en cascada. Un ingrediente ya seguido suma su objetivo.\n\nEn ordenador, hacer clic en una casilla la despliega (nombre completo, valor actual editable a mano, botón de reinicio) y arrastrar y soltar reordena el seguimiento.\n\nA partir de 3 entradas, el botón − activa la selección múltiple. Sin selección, «Eliminar todo» vacía el seguimiento sin pedir confirmación.',
    'help.fightHistory.title': 'Historial > Combates',
    'help.fightHistory.body':
      'Conserva en memoria los 30 últimos combates de la sesión: resultado (victoria, derrota o interrumpido), número de turnos, duración, daño por personaje/enemigo, botín y XP. Conectado a una cuenta, el historial completo además se guarda sin límite y se puede cargar más atrás con el botón «Cargar más» (la flecha contigua elige el alcance: 1 semana, 1 mes o 1 año); como invitado, solo siguen disponibles esos 30 últimos combates.\n\nEl campo de búsqueda filtra los combates por enemigo, aliado u objeto de botín.\n\nLos combates se agrupan de tres formas (botones sobre la lista): Día, Origen (sesión en curso separada del historial de la cuenta, solo conectado) y Mazmorras y familias (por mazmorra/brecha, o por familia de monstruo). El botón contiguo pliega o despliega todos los grupos.\n\nLos combates de una misma mazmorra (salas sucesivas e intento(s) de jefe) se reúnen automáticamente en una sola entrada plegada, para no perder al jefe entre las salas — el número de combates y la duración total sustituyen al detalle individual mientras siga plegada. Cuando la piedra de esa mazmorra está en el botín del combate de jefe, aparece una insignia en su ilustración.\n\nLa ilustración del combate prioriza un jefe de mazmorra, luego un archimonstruo, un dominante o, en su defecto, el monstruo que más daño hizo.\n\nUn combate desplegado ofrece los mismos interruptores Acumulado/Turno y Daño/Armadura/Curación que el combate en curso. Su botín (solo victorias) se ordena por nombre, cantidad o rareza.\n\nClic derecho en un objeto del botín (o clic en su llave): corregir su identidad cuando varios objetos comparten ese nombre.\nClic derecho en un aliado: cambiar su clase/sexo mostrado.\nClic derecho en una línea de hechizo del detalle de un combatiente: reasignar ese ataque a otro combatiente.',
    'help.purchases.title': 'Historial > Compras',
    'help.purchases.body':
      'Detecta automáticamente una compra (comerciante o Casa de Subastas) cuando una pérdida de kamas va seguida inmediatamente de la recogida de un objeto. Una recuperación de kamas de la Casa de Subastas (una ganancia de kamas fuera de combate y fuera de un intercambio) también se registra aquí, bajo la fuente «Casa de Subastas», sin objeto ni cantidad.\n\nAgrupadas por día, ordenables de más reciente a más antigua (o al revés) y filtrables con una búsqueda (nombre de objeto o fecha). Conectado a una cuenta, el historial completo se guarda sin límite y se puede cargar día a día con el botón «Cargar más» (la flecha contigua elige el alcance: 1 semana, 1 mes o 1 año); como invitado, solo son visibles las compras de la sesión actual.\n\nClic derecho en un objeto: añadirlo al seguimiento con un clic («+ Seguir») y, cuando varios objetos comparten ese nombre, corregir su identidad.',
    'help.trades.title': 'Historial > Intercambios',
    'help.trades.body':
      'Registra los intercambios de la ventana de trueque con OTRO jugador: objetos y kamas dados/recibidos.\n\nLos intercambios entre dos personajes de tu propio roster (declarados en Perfil > Personajes) NO se registran: no son intercambios reales con otro jugador.\n\nAgrupados por día, ordenables de más reciente a más antiguo (o al revés) y filtrables con una búsqueda (personaje, objeto o fecha). Conectado a una cuenta, el historial completo se guarda sin límite y se puede cargar más allá con el botón «Cargar más» (la flecha contigua elige el alcance: 1 semana, 1 mes o 1 año); como invitado, solo son visibles los intercambios de la sesión actual.\n\nClic derecho en un objeto dado o recibido: corregir su identidad cuando varios objetos comparten ese nombre.',
    'help.pacts.title': 'Historial > Pacto',
    'help.pacts.body':
      'La función «Pacto» del juego desvía el botín de tus combates hacia una dimensión separada: tus combates ya no muestran ningún botín propio, los objetos acumulados solo vuelven a ser visibles al extraerlos manualmente en el juego.\n\nSin cuenta, esta tarjeta solo aparece tras detectar una primera extracción en el archivo de registro; con una cuenta, siempre está visible. Cada extracción conserva su propia línea con fecha y hora, con la lista completa de objetos recogidos en ese momento — nunca fusionada con otra extracción.\n\nAgrupadas por día, ordenables de más reciente a más antiguo (o al revés) y filtrables con una búsqueda (nombre de objeto o fecha). Conectado a una cuenta, el historial completo se guarda sin límite y se puede cargar más allá con el botón «Cargar más» (la flecha contigua elige el alcance: 1 semana, 1 mes o 1 año); como invitado, solo son visibles las extracciones de la sesión actual.\n\nClic derecho en un objeto extraído: corregir su identidad cuando varios objetos comparten ese nombre.',
    'help.chat.title': 'Chat',
    'help.chat.body':
      'Muestra los mensajes del chat leídos en wakfu.log, clasificados por canal (Proximidad, Grupo, Gremio, Reclutamiento, Comercio, Comunidad).\n\nLos botones de canal permiten mostrar solo algunos canales.\n\nSe pueden añadir búsquedas personalizadas (texto + canal, o Global para todos los canales): buscan en el mensaje Y en el nombre de su autor. Un mensaje que coincide se resalta y lanza una alerta sonora — las búsquedas no ocultan ningún mensaje, solo lo señalan.\n\nCuando el chat está plegado en el menú, un contador indica allí el número de mensajes que coinciden con tus búsquedas.\n\nEl desplazamiento automático se detiene en cuanto subes manualmente; el botón «↓» vuelve abajo.',
    'help.profileAlerts.title': 'Perfil > Alertas',
    'help.profileAlerts.body':
      'Elige los objetos que lanzan una alerta (sonido + mensaje + confeti) al recogerlos. La búsqueda «+» permite añadir otros además de los 10 objetos predeterminados, que luego se pueden quitar uno a uno (cruz en la casilla) — a diferencia de los objetos predeterminados, que nunca se pueden eliminar.\n\nEl icono de altavoz de cada casilla activa o desactiva el sonido de ese objeto: sin sonido, el mensaje y el confeti se siguen mostrando. El botón de prueba reproduce el sonido para comprobar el ajuste sin esperar una recogida real.\n\nEl mensaje se cierra automáticamente tras el tiempo ajustado aquí (modo Auto), o permanece hasta cerrarlo a mano (modo Manual).',
    'help.profileTheme.title': 'Perfil > Accesibilidad > Tema',
    'help.profileTheme.body':
      'Elige la apariencia de la aplicación: el tema oscuro original, o una de las 4 variantes claras (Pizarra, Pergamino, Nórdico, Alto contraste), cada una calibrada para seguir siendo legible sobre fondo claro.\n\nEsta elección es independiente del modo daltónico justo debajo, pero ambos se combinan: los colores adaptados al daltonismo se aplican sobre el tema activo, oscuro o claro.',
    'help.profileColorblind.title': 'Perfil > Accesibilidad > Daltonismo',
    'help.profileColorblind.body':
      'Adapta los colores más sensibles de la aplicación (victoria/derrota, daño elemental, rareza de objeto, canales de chat) al tipo de daltonismo elegido, para que sigan siendo distinguibles.\n\nProtanopia y deuteranopia se agrupan en una sola opción: ambas provocan la misma confusión rojo-verde, así que se aplica la misma corrección.\n\nLa vista previa antes/después bajo el selector muestra exactamente qué colores cambian con el perfil elegido.',
    'help.profileCharacters.title': 'Perfil > Personajes',
    'help.profileCharacters.body':
      'Declara aquí los personajes de tus cuentas: esto permite que la aplicación te reconozca en los registros y distinga bien tus intercambios internos (entre tus propios personajes, nunca registrados) de los intercambios con otros jugadores.\n\nSe pueden añadir varias cuentas (multicuenta), cada una renombrable; el botón «Añadir personaje» abre un formulario (nombre, clase, sexo) para declarar cada personaje, y luego arrastra y suelta para reordenar los personajes de una cuenta.\n\nCada cuenta puede recibir un servidor de juego: se usa para asociar el historial y la insignia de servidor de la cabecera con el mundo correcto si juegas en varios servidores.',
    'help.profileConnection.title': 'Perfil > Inicio de sesión',
    'help.profileConnection.body':
      'Inicia sesión con Discord o Google para recuperar tus ajustes, personajes y seguimiento en todos tus dispositivos.\n\nIniciar sesión es opcional: sin cuenta la aplicación funciona exactamente igual y todos tus datos permanecen en este navegador.\n\nNo gestionamos ninguna contraseña. Solo se conserva tu correo verificado, para reconocer tu cuenta. El contenido del chat del juego nunca se envía.\n\nEn tu primer inicio de sesión, si ya existen datos localmente y/o en la cuenta, decides tú mismo qué hacer con ellos: nada se fusiona nunca automáticamente.\n\nUna cuenta usa un solo proveedor: inicia sesión siempre con el que usaste para crearla (Discord o Google).\n\nUna vez conectado, esta misma pestaña permite gestionar tus dispositivos conectados (revocación), forzar una sincronización inmediata, exportar todos tus datos o eliminar tu cuenta.\n\nCon o sin cuenta, los botones ↓ Exportar e ↑ Importar arriba del perfil guardan y restauran tus ajustes en un archivo JSON.',

    'onboarding.helpButton': 'Tutorial',
    'onboarding.prev': 'Anterior',
    'onboarding.next': 'Siguiente',
    'onboarding.finish': 'Empezar a jugar',
    'onboarding.help.replay': 'Repetir todo el tutorial',
    'onboarding.help.replayDesc': 'Desde el principio, {{count}} pasos',
    'onboarding.help.jumpTo': 'Ir directamente a…',
    'onboarding.welcome.title': 'Bienvenido a Wakfu Companion',
    'onboarding.welcome.desc':
      'Tu compañero de juego lee el registro de Wakfu en directo: daño, botín, kamas, chat, alertas. Seis capítulos para recorrerlo todo, en orden o a la carta.',
    'onboarding.chat.title': 'El chat del juego, filtrado para ti',
    'onboarding.done.title': '¡Todo listo!',

    'onboarding.toc': 'Índice',
    'onboarding.skip': 'Ir al resumen',
    'onboarding.intro': 'Introducción',
    'onboarding.outro': 'Conclusión',
    'onboarding.chapterNumber': 'Capítulo {{n}}',
    'onboarding.chapterStep': '{{count}} paso',
    'onboarding.chapterSteps': '{{count}} pasos',
    'onboarding.track.label': 'Recorrido',
    'onboarding.track.full': 'Completo',
    'onboarding.track.essential': 'Esencial',
    'onboarding.zoomHint': 'Clic para ampliar',
    'onboarding.chapter.start.label': 'Empezar',
    'onboarding.chapter.start.desc': 'Archivo de registro, cabecera',
    'onboarding.chapter.tracker.label': 'Seguimiento',
    'onboarding.chapter.tracker.desc': 'Contadores, modos, recetas',
    'onboarding.chapter.fight.label': 'Combates',
    'onboarding.chapter.fight.desc': 'En directo, correcciones, historial',
    'onboarding.chapter.history.label': 'Historial y resumen',
    'onboarding.chapter.history.desc': 'Compras, intercambios, pacto, balance',
    'onboarding.chapter.chat.label': 'Chat y alertas',
    'onboarding.chapter.chat.desc': 'Canales, búsquedas, botín',
    'onboarding.chapter.custom.label': 'Personalizar',
    'onboarding.chapter.custom.desc': 'Perfil, disposición, temas, cuenta',
    'onboarding.welcome.eyebrow': 'Tutorial · {{count}} pasos',
    'onboarding.done.eyebrow': '¡Vamos!',
    'onboarding.done.intro': 'Dos reflejos para después:',
    'onboarding.done.help1':
      '<b>El «?» de cada panel</b> explica en detalle sus reglas y sus límites.',
    'onboarding.done.help2':
      '<b>El botón Tutorial de la cabecera</b> repite esta guía o salta directamente a un capítulo. En móvil, está en el menú ☰.',
    'onboarding.done.outro': 'Abre Wakfu y entra en combate: tus cifras llegan solas. ¡Buen juego!',
    'onboarding.setup.toc': 'Conectar wakfu.log',
    'onboarding.setup.title': 'Conecta tu archivo de registro, una sola vez',
    'onboarding.setup.lede':
      'La aplicación lee wakfu.log de forma continua, en local en tu navegador. Ningún dato del juego sale a Internet.',
    'onboarding.setup.l1':
      '<b>Suelta el archivo</b>Arrastra wakfu.log a la zona o haz clic para abrirlo. Solo se acepta wakfu.log: wakfu_chat.log se rechaza.',
    'onboarding.setup.l2':
      '<b>Consejo</b>Una captura del explorador muestra dónde está el archivo.',
    'onboarding.setup.l3':
      '<b>Ruta por defecto</b>%AppData%\\zaap\\gamesLogs\\wakfu\\logs\\ — pégala en la barra de direcciones del explorador.',
    'onboarding.setup.l4':
      '<b>¿Por qué?</b>Explica por qué solo Chrome, Edge y Opera pueden seguir el archivo en directo.',
    'onboarding.setup.l5':
      '<b>Sin archivo</b>Inicia sesión con Discord o Google: personajes y seguimiento siguen disponibles, sin lectura en directo.',
    'onboarding.setup.l6':
      '<b>Wakfu Overlay</b>¿Ya lo usas? Lee wakfu.log por ti: continúa sin archivo.',
    'onboarding.setup.m1':
      '<b>Al volver</b> El navegador pide confirmación de nuevo. Basta un clic en «Reconectar».',
    'onboarding.setup.m2':
      '<b>Navegador incompatible</b> Firefox y Safari no pueden seguir un archivo en directo. Se ofrecen enlaces a navegadores compatibles.',
    'onboarding.setup.m3':
      '<b>En móvil</b> Ningún navegador lee el archivo: usa «Continuar sin archivo de registro» (5).',
    'onboarding.header.toc': 'La cabecera',
    'onboarding.header.title': 'La cabecera, tu panel de mando',
    'onboarding.header.lede':
      'Todo lo relativo a la sesión y a tus preferencias generales cabe en una sola línea.',
    'onboarding.header.r1': 'Lado izquierdo: la sesión',
    'onboarding.header.r2': 'Lado derecho: tus preferencias',
    'onboarding.header.n1':
      '<b>Servidor</b>: deducido del último de tus personajes visto en el registro. «Sin definir» abre Perfil › Personajes.',
    'onboarding.header.n2':
      '<b>Cambiar archivo</b>: olvida el archivo conectado y vuelve a la pantalla de conexión.',
    'onboarding.header.n3':
      '<b>Reiniciar</b>: pone la sesión a cero, incluidos los contadores del seguimiento y tus correcciones manuales.',
    'onboarding.header.n4':
      '<b>Tutorial</b>: repetir esta guía o saltar directamente a un capítulo.',
    'onboarding.header.n5': '<b>Tema</b>: cambia entre oscuro y claro.',
    'onboarding.header.n6': '<b>Idioma</b>: francés, inglés, español o portugués.',
    'onboarding.header.n7':
      '<b>Perfil</b>: tu avatar. La insignia «NEW» señala una sección del perfil aún no visitada.',
    'onboarding.trackAdd.toc': 'Añadir un seguimiento',
    'onboarding.trackAdd.title': 'Sigue un objeto o un monstruo en dos clics',
    'onboarding.trackAdd.lede':
      'El seguimiento cuenta automáticamente tus recogidas y victorias con cada nueva línea del registro.',
    'onboarding.trackAdd.l1':
      '<b>Elige el modo</b>Incremental, Cuenta atrás u Objetivo. El modo elegido pasa a ser el predeterminado.',
    'onboarding.trackAdd.l2':
      '<b>Busca</b>Objetos y monstruos en la misma búsqueda. Filtra por categoría, confirma con Intro.',
    'onboarding.trackAdd.l3':
      '<b>Objetivo rápido</b>Cada ficha 10 / 50 / 100 / 500 / 1000 se suma al objetivo. Alt+clic la resta.',
    'onboarding.trackAdd.l4': '<b>Objetivo exacto</b>Escribe cualquier valor de 1 a 9 999.',
    'onboarding.trackAdd.m1':
      '<b>Resultados</b> Las entradas ya seguidas aparecen en gris. El icono de pergamino indica un objeto con receta.',
    'onboarding.trackModes.toc': 'Los tres modos',
    'onboarding.trackModes.title': 'Tres formas de contar',
    'onboarding.trackModes.lede':
      'Cada casilla muestra su modo: un número solo, o un contador «x / objetivo» con su icono.',
    'onboarding.trackModes.m1':
      '<b>Incremental</b> Empieza en 0 y sube sin límite. Ideal para medir una sesión de farmeo.',
    'onboarding.trackModes.m2':
      '<b>Cuenta atrás</b> Empieza en el objetivo y baja hasta 0. En 0: alerta «¡Contador agotado!».',
    'onboarding.trackModes.m3':
      '<b>Objetivo</b> Empieza en 0 y sube hasta el objetivo. Alcanzado: alerta «¡Objetivo alcanzado!».',
    'onboarding.trackModes.tip':
      'La carga inicial del archivo nunca cuenta: solo las líneas escritas después de la conexión hacen avanzar tus contadores.',
    'onboarding.trackManage.toc': 'Gestionar las casillas',
    'onboarding.trackManage.title': 'Corrige, reinicia, ordena',
    'onboarding.trackManage.lede':
      'Un clic en una casilla la despliega. Muestra el nombre completo y las acciones.',
    'onboarding.trackManage.r1': 'Una casilla desplegada',
    'onboarding.trackManage.a1':
      '<b>Valor actual</b>: corrige el contador a mano. El objetivo se fija al crearla.',
    'onboarding.trackManage.a2': '<b>Reiniciar</b>: vuelve a 0, o al objetivo en una cuenta atrás.',
    'onboarding.trackManage.a3': '<b>Quitar</b>: confirmación «Sí / No».',
    'onboarding.trackManage.a4':
      'Arrastra y suelta una casilla para cambiar el orden (en ordenador).',
    'onboarding.trackManage.r2': 'Limpieza en serie',
    'onboarding.trackManage.b1':
      '<b>Botón −</b>: aparece a partir de 3 entradas. Activa la selección múltiple.',
    'onboarding.trackManage.b2':
      '<b>Eliminar (n)</b>: quita la selección. Sin selección, el botón pasa a «Eliminar todo».',
    'onboarding.trackManage.b3': 'Atención: la eliminación en serie no pide confirmación.',
    'onboarding.recipe.toc': 'Recetas',
    'onboarding.recipe.title': 'Toda una receta en un clic',
    'onboarding.recipe.lede':
      'Para un objeto fabricable, el seguimiento crea una cuenta atrás por cada ingrediente.',
    'onboarding.recipe.r1': 'En la búsqueda',
    'onboarding.recipe.a1':
      '<b>Icono de pergamino</b>: abre la ventana de receta en lugar de añadir el propio objeto. Solo aparece para un objeto fabricable.',
    'onboarding.recipe.r2': 'Cantidad e ingredientes',
    'onboarding.recipe.b1': '<b>Cantidad</b>: los ingredientes se multiplican en consecuencia.',
    'onboarding.recipe.b2':
      '<b>Ingredientes</b>: un ingrediente con su propia receta puede sustituirse por sus subingredientes, en cascada.',
    'onboarding.recipe.b3':
      '<b>Validar</b>: crea cuentas atrás. Si un ingrediente ya se sigue, su objetivo se suma.',
    'onboarding.fightLive.toc': 'Combate en directo',
    'onboarding.fightLive.title': 'Quién pega más fuerte, en directo',
    'onboarding.fightLive.lede':
      'El combate en curso aparece al principio de la tarjeta Combates, alimentado línea a línea.',
    'onboarding.fightLive.l1':
      '<b>Acumulado / Turno</b>El total del combate, o el detalle de un turno. Navega con ‹ › o las flechas del teclado.',
    'onboarding.fightLive.l2':
      '<b>Daño · Armadura · Curación</b>Cambia la estadística que muestran las dos listas.',
    'onboarding.fightLive.l3': '<b>Enemigos</b>Con su total. Los homónimos se numeran #1, #2…',
    'onboarding.fightLive.l4':
      '<b>Aliados</b>La barra bajo cada nombre muestra su parte del total. Un clic despliega el detalle por hechizo y elemento.',
    'onboarding.fightLive.tip':
      '¿Varias cuentas en combate a la vez? Aparece una pestaña «Combate 1, Combate 2…» para cada una.',
    'onboarding.fightViews.toc': 'Turno a turno y estadísticas',
    'onboarding.fightViews.title': 'Tres lecturas de un mismo combate',
    'onboarding.fightViews.m1':
      '<b>Por hechizo</b> Haz clic en un combatiente: cada hechizo con su daño, coloreado por elemento.',
    'onboarding.fightViews.m2':
      '<b>Turno a turno</b> El interruptor «Turno» aísla un turno. Las flechas recorren el combate.',
    'onboarding.fightViews.m3':
      '<b>Armadura y curaciones</b> Las mismas listas, para la armadura dada o los PV devueltos.',
    'onboarding.fightFix.toc': 'Corregir una atribución',
    'onboarding.fightFix.title': '¿El registro se equivoca? Corrígelo',
    'onboarding.fightFix.lede': 'El clic derecho abre las correcciones. Se recuerdan para después.',
    'onboarding.fightFix.r1': 'Clic derecho en un hechizo',
    'onboarding.fightFix.a1':
      'Reasigna este hechizo y su daño a otro combatiente, aliado o enemigo. Disponible en la estadística Daño.',
    'onboarding.fightFix.r2': 'Clic derecho en un aliado',
    'onboarding.fightFix.b1': 'Elige su clase y su sexo, en iconos pequeños o en retratos grandes.',
    'onboarding.fightFix.tip':
      'Dos gestos más: <b>arrastrar un nombre</b> de una lista a otra para corregir un aliado clasificado como enemigo (solo combate en curso), y <b>clic derecho en un enemigo</b> para añadirlo al seguimiento.',
    'onboarding.fightHistory.toc': 'Historial de combates',
    'onboarding.fightHistory.title': 'Cada combate, archivado y consultable',
    'onboarding.fightHistory.lede':
      'Los 30 últimos combates quedan en memoria. Con una cuenta, el historial completo se conserva sin límite.',
    'onboarding.fightHistory.l1': '<b>Búsqueda</b>Filtra por enemigo, aliado u objeto de botín.',
    'onboarding.fightHistory.l2':
      '<b>Agrupar</b>Por Día, por Origen (sesión o cuenta, conectado) o por Mazmorras y familias.',
    'onboarding.fightHistory.l3':
      '<b>Plegar todo</b>Pliega o despliega todos los grupos de una vez.',
    'onboarding.fightHistory.l4':
      '<b>Resultado</b>Victoria, Derrota o Interrumpido. Las salas de una mazmorra se agrupan tras el jefe.',
    'onboarding.fightHistory.m1':
      '<b>Un combate desplegado</b> Los mismos interruptores que en directo, botín ordenable por nombre, cantidad o rareza (solo victorias), XP por personaje.',
    'onboarding.fightHistory.m2':
      '<b>Conectado: tres agrupaciones</b> El modo Origen separa la sesión en curso del historial de la cuenta.',
    'onboarding.ledger.toc': 'Compras, intercambios, pacto',
    'onboarding.ledger.title': 'Tus kamas, bajo control',
    'onboarding.ledger.lede':
      'Tres registros automáticos, agrupados por día, con búsqueda y orden. Conectado: «Cargar más» retrocede por semana, mes o año.',
    'onboarding.ledger.m1':
      '<b>Compras</b> Una pérdida de kamas seguida de una recogida se convierte en compra. Las ventas cobradas de la Casa de Subastas se añaden. Clic derecho: «+ Seguir» o corregir el objeto.',
    'onboarding.ledger.m2':
      '<b>Intercambios</b> Kamas y objetos dados o recibidos con otro jugador. Los intercambios entre tus propios personajes se ignoran.',
    'onboarding.ledger.m3':
      '<b>Pacto</b> Cada extracción de pacto, con fecha y hora y la lista de objetos recuperados.',
    'onboarding.recap.toc': 'Resumen',
    'onboarding.recap.title': 'El balance, de la sesión al año',
    'onboarding.recap.lede':
      'La tarjeta Resumen está plegada en el menú por defecto. Un clic en «Resumen de sesión» la despliega.',
    'onboarding.recap.r1': 'Sesión',
    'onboarding.recap.a1':
      'XP, kamas netos (el detalle aparece al pasar el ratón), victorias-derrotas, desafíos, duración, y luego XP por personaje y botín.',
    'onboarding.recap.r2': 'Día, Mes, Año',
    'onboarding.recap.b1': '<b>Periodo</b>: con una cuenta, agrega todo tu historial.',
    'onboarding.recap.b2': '<b>Navegación</b>: ‹ › o el calendario para elegir el periodo.',
    'onboarding.recap.b3': '<b>Detalle</b>: acumulado, por mazmorra y familia, o por tipo.',
    'onboarding.chat.toc': 'Chat',
    'onboarding.chat.lede':
      'Los mensajes llegan en directo. El desplazamiento se pausa en cuanto subes.',
    'onboarding.chat.l1': '<b>Canales</b>Haz clic en un canal para mostrarlo u ocultarlo.',
    'onboarding.chat.l2':
      '<b>Búsqueda</b>Una palabra + un canal (o Global). Busca en el mensaje y en el autor.',
    'onboarding.chat.l3':
      '<b>Tus búsquedas</b>Un mensaje que coincide se resalta y suena. No se oculta nada.',
    'onboarding.chat.m1':
      '<b>Chat plegado</b> Plegado en el menú, el chat muestra un contador de mensajes que coinciden con tus búsquedas.',
    'onboarding.alerts.toc': 'Alertas de botín',
    'onboarding.alerts.title': 'No te pierdas nunca más un drop',
    'onboarding.alerts.lede': 'Cae un objeto de tu lista: sonido, mensaje y confeti.',
    'onboarding.alerts.r1': 'La alerta',
    'onboarding.alerts.a1':
      'Se cierra sola tras el tiempo elegido, o permanece hasta que la cierres.',
    'onboarding.alerts.r2': 'Perfil › Alertas sonoras',
    'onboarding.alerts.b1': '<b>Probar</b>: reproduce el sonido sin esperar un drop real.',
    'onboarding.alerts.b2': '<b>Cierre</b>: Auto (tiempo en segundos) o Manual.',
    'onboarding.alerts.b3': '<b>Añadir</b>: cualquier objeto, además de los 10 predeterminados.',
    'onboarding.alerts.b4':
      '<b>Altavoz</b>: silencia este objeto; el mensaje se sigue mostrando. La cruz quita un objeto añadido.',
    'onboarding.identity.toc': 'Avatar y apodo',
    'onboarding.identity.title': 'Tu avatar, tu apodo',
    'onboarding.identity.lede': 'Se muestran en la cabecera y en tu perfil.',
    'onboarding.identity.l1': '<b>Apodo</b>Lápiz para editar, Intro para validar.',
    'onboarding.identity.l2':
      '<b>Galería</b>Galería MMO (retratos de clase) o fan-arts de Barbottine, Hoopyon, Papetona.',
    'onboarding.identity.l3':
      '<b>Mosaico</b>Haz clic en un retrato. Al pasar el ratón se indican la clase y el sexo.',
    'onboarding.layout.toc': 'Disposición del panel',
    'onboarding.layout.title': 'Un panel a tu medida',
    'onboarding.layout.lede':
      'Perfil › Personalización. El esquema se actualiza con cada ajuste y «Restablecer» vuelve a la disposición original.',
    'onboarding.layout.m1':
      '<b>Posición del menú</b> Izquierda, derecha, o en franja bajo la cabecera.',
    'onboarding.layout.m2':
      '<b>Posición de los objetivos</b> Fila arriba o abajo, columna a la izquierda o a la derecha.',
    'onboarding.layout.m3':
      '<b>Agrupación del historial</b> Combates, Compras, Intercambios, Pacto: una tarjeta cada uno, o agrupados en pestañas (2 como mínimo).',
    'onboarding.layout.m4':
      '<b>Composición</b> Reparto igual, o una tarjeta destacada con las demás apiladas al lado.',
    'onboarding.layout.m5': '<b>Ejemplo</b> Menú y objetivos a la izquierda.',
    'onboarding.layout.m6': '<b>Ejemplo</b> Reparto igual, objetivos abajo.',
    'onboarding.layout.tip':
      'Cada tarjeta tiene un botón de plegado arriba a la derecha: pasa al menú, y un clic la vuelve a abrir.',
    'onboarding.themes.toc': 'Temas y accesibilidad',
    'onboarding.themes.title': 'Cinco ambientes, tres perfiles de color',
    'onboarding.themes.lede': 'Perfil › Accesibilidad. El tema y el modo daltónico se combinan.',
    'onboarding.themes.m1': '<b>Oscuro</b>',
    'onboarding.themes.m2': '<b>Pizarra</b>',
    'onboarding.themes.m3': '<b>Pergamino</b>',
    'onboarding.themes.m4': '<b>Nórdico</b>',
    'onboarding.themes.m5': '<b>Alto contraste</b>',
    'onboarding.themes.m6':
      '<b>Modo daltónico</b> Protanopia/deuteranopia o tritanopia: la vista previa muestra cada color antes → después (victoria/derrota, elementos, rarezas, canales).',
    'onboarding.roster.toc': 'Personajes y cuentas',
    'onboarding.roster.title': 'Declara tus personajes',
    'onboarding.roster.lede':
      'La aplicación te reconoce en el registro e ignora los intercambios entre tus propios personajes.',
    'onboarding.roster.r1': 'Cuentas y servidor',
    'onboarding.roster.a1': 'Varias cuentas posibles, cada una renombrable (salvo «Principal»).',
    'onboarding.roster.a2':
      'Elige el servidor de cada cuenta: alimenta la insignia de la cabecera.',
    'onboarding.roster.a3': 'Arrastra y suelta los personajes para cambiar su orden.',
    'onboarding.roster.r2': 'Añadir un personaje',
    'onboarding.roster.b1':
      'Nombre, clase y sexo. La clase ya no se puede cambiar tras la creación: elimina y vuelve a crear el personaje si hace falta.',
    'onboarding.account.toc': 'Cuenta y sincronización',
    'onboarding.account.title': 'Tus datos, en todos tus dispositivos',
    'onboarding.account.lede':
      'Iniciar sesión es opcional. Sin cuenta, todo se queda en este navegador.',
    'onboarding.account.r1': 'Invitado',
    'onboarding.account.a1':
      'Inicio de sesión con Discord o Google, sin contraseña. «Eliminar los datos de este dispositivo» empieza de cero.',
    'onboarding.account.r2': 'Conectado',
    'onboarding.account.b1': 'Dispositivos conectados: revoca uno o todos.',
    'onboarding.account.b2':
      '«Sincronizar ahora» y «Exportar (archivo)»: todos tus datos, historial del servidor incluido.',
    'onboarding.account.b3': 'Cerrar sesión, o eliminar la cuenta.',
    'onboarding.account.b4': 'El contenido del chat del juego nunca se envía.',
    'onboarding.account.tip':
      'También sin cuenta, <b>↓ Exportar</b> e <b>↑ Importar</b> (arriba del perfil) guardan tus ajustes en un archivo JSON.',
    'onboarding.bugReport.toc': 'Informar de un error',
    'onboarding.bugReport.title': '¿Un error? Envíanos tu log',
    'onboarding.bugReport.lede':
      'Tu wakfu.log se anonimiza en el navegador antes de salir de tu ordenador.',
    'onboarding.bugReport.r1': 'Arriba del perfil',
    'onboarding.bugReport.n1': '<b>↓ Exportar</b> tus ajustes a un archivo JSON.',
    'onboarding.bugReport.n2': '<b>↑ Importar</b> un archivo exportado.',
    'onboarding.bugReport.n3': '<b>Informar de un error</b> abre la ventana de anonimización.',
    'onboarding.bugReport.r2': 'Anonimizar y luego enviar',
    'onboarding.bugReport.n4':
      '<b>Elige wakfu.log</b>: la copia «wakfu-anonymous.log» se descarga sola.',
    'onboarding.bugReport.n5':
      '<b>Resumen</b>: jugadores anonimizados, mensajes privados eliminados.',
    'onboarding.bugReport.b1':
      'Adjunta el archivo a un correo que describa el problema, enviado a contact@wakfu-companion.com.',
    'onboarding.bugReport.tip':
      'Mensajes privados eliminados; nombres, cuentas, chat público, IP y rutas reemplazados. El archivo solo sale si lo envías tú.',
    'onboarding.mobile.toc': 'En móvil',
    'onboarding.mobile.title': 'También en tu bolsillo',
    'onboarding.mobile.lede': 'En una pantalla pequeña, el panel pasa a pestañas.',
    'onboarding.mobile.m1': '<b>Pestañas</b> Seguimiento, Combates, Historial, Chat, Resumen.',
    'onboarding.mobile.m2': '<b>Seguimiento</b> Modo y búsqueda siempre visibles.',
    'onboarding.mobile.m3': '<b>Menú ☰</b> Tema, idioma, servidor, tutorial, perfil.',
    'onboarding.mobile.m4': '<b>Todas las pestañas</b> Una hoja lista cada tarjeta.',
    'help.recap.title': 'Resumen',
    'help.recap.body':
      'Resume tu actividad: XP ganada, kamas netos (al pasar el ratón se detallan combates, ventas en la Casa de Subastas, compras e intercambios), victorias-derrotas, desafíos superados-fallidos y duración, y luego XP por personaje y botín.\n\nLa tarjeta está plegada por defecto en el menú del panel: un clic la despliega, su botón de plegado la vuelve a plegar.\n\nSin cuenta, solo está disponible la sesión en curso (desde la conexión del archivo).\n\nConectado a una cuenta, el interruptor Sesión/Día/Mes/Año agrega todo tu historial en el periodo elegido. Las flechas ‹ › pasan al periodo anterior o siguiente, y el calendario permite elegir uno directamente. El interruptor contiguo muestra el detalle acumulado, por mazmorra y familia de monstruo, o por tipo.',
    'help.profileIdentity.title': 'Perfil > Identidad',
    'help.profileIdentity.body':
      'Elige el apodo y el avatar que se muestran en la cabecera y en tu perfil.\n\nEl apodo se edita con el lápiz: Intro valida, Escape cancela.\n\nLa «Galería MMO» ofrece el retrato de cada clase, en versión masculina y femenina. Las galerías de fan-art (Barbottine, Hoopyon, Papetona) se cargan desde el sitio de Ankama.\n\nHaz clic en un retrato para elegirlo; al pasar el ratón se indican la clase y el sexo.',
    'help.profileLayout.title': 'Perfil > Personalización',
    'help.profileLayout.body':
      'Organiza el panel: el esquema se actualiza con cada ajuste y «Restablecer» vuelve a la disposición original.\n\nPosición del menú: barra vertical a la izquierda o a la derecha, o franja bajo la cabecera. El menú lista las tarjetas plegadas: un clic vuelve a abrir una.\n\nPosición de los objetivos (tus seguimientos): fila arriba o abajo, columna a la izquierda o a la derecha.\n\nAgrupación del historial: Combates, Compras, Intercambios y Pacto tienen cada uno su tarjeta, o se agrupan en pestañas en una tarjeta «Historial» (al menos dos marcados). Por defecto, Compras, Intercambios y Pacto están agrupados.\n\nComposición: reparto igual de las tarjetas, o una tarjeta destacada con las demás apiladas al lado, en el lado que elijas.\n\nOrden de los bloques: arrastra una tarjeta del esquema sobre otra para intercambiarlas, o usa las flechas que aparecen al pasar el ratón.\n\nConectado a una cuenta, esta disposición se sincroniza entre tus dispositivos. En móvil, las tarjetas pasan a ser pestañas.',

    'footer.copyright':
      'WAKFU MMORPG: © 2012-{{year}} Ankama Studio. Todos los derechos reservados. WAKFU y ANKAMA son marcas o marcas registradas de Ankama en Francia y/o en otros países.\nEl sitio WAKFU-COMPANION es un sitio no oficial sin ningún vínculo con Ankama.',
    'footer.notice': 'Aviso legal',
    'footer.privacy': 'Política de privacidad',
    'footer.terms': 'Condiciones de uso',
    'footer.build.prefix': 'Build',
    'footer.build': '{{version}} • {{date}}',
    'footer.privacyCommitments.pill': 'Privacidad: nuestros compromisos',
    'footer.privacyCommitments.title': 'Qué hace Wakfu Companion con tus datos',
    'footer.privacyCommitments.noTracker.title': 'Sin rastreadores',
    'footer.privacyCommitments.noTracker.body':
      'Ni publicidad ni medición de audiencia: las únicas cookies sirven para el funcionamiento del sitio.',
    'footer.privacyCommitments.noAccount.title': 'Sin cuenta por defecto',
    'footer.privacyCommitments.noAccount.body':
      'Tus datos se quedan en tu navegador. El archivo wakfu.log nunca se envía.',
    'footer.privacyCommitments.export.title': 'Exportación en un clic',
    'footer.privacyCommitments.export.body':
      'Todos tus datos en un archivo, desde la pestaña «Inicio de sesión» del perfil.',
    'footer.privacyCommitments.erase.title': 'Eliminación completa',
    'footer.privacyCommitments.erase.body': 'Tu cuenta y todo su historial, en cualquier momento.',
    'footer.privacyCommitments.readPolicy': 'Leer la política de privacidad ›',
    'update.available': 'Hay una nueva versión disponible.',
    'update.reload': 'Recargar',
    'update.dismiss': 'Más tarde',
    'overlay.announcement.badge': 'Nuevo',
    'overlay.announcement.title': '¡Llegó el overlay!',
    'overlay.announcement.text':
      'Tus daños, tus seguimientos, tu resumen en directo y mucho más, encima del juego.',
    'overlay.announcement.availableOn': 'Disponible en',
    'overlay.announcement.and': 'y',
    'overlay.announcement.action': 'Descubrir',
    'overlay.conflict.badge': 'Importante',
    'overlay.conflict.title': 'wakfu.log leído dos veces: tus datos están falseados',
    'overlay.conflict.text':
      'Un overlay de Wakfu Companion está emparejado con tu cuenta, y este sitio también lee tu <b>wakfu.log</b>. Ambos envían entonces los mismos combates al servidor: se cuentan dos veces, lo que falsea los datos guardados en tu cuenta y, por tanto, los que muestra el sitio.',
    'overlay.conflict.solution':
      'El overlay ya lee el archivo por ti: desde ahora puedes usar el sitio <b>sin wakfu.log</b>.',
    'overlay.conflict.step1':
      'Haz clic en <b>⇄</b> junto a <b>wakfu.log</b>, en la parte superior de la pantalla.',
    'overlay.conflict.step1Alt':
      'Cabecera del sitio: wakfu.log seguido del botón ⇄ (cambiar de archivo)',
    'overlay.conflict.step2':
      'En la pantalla de inicio, haz clic en <b>Continuar sin archivo de log</b>.',
    'overlay.conflict.step2Alt': 'Botón «Continuar sin archivo de log» de la pantalla de inicio',
    'overlay.conflict.step3':
      'La cabecera muestra entonces <b>Overlay</b>: solo el overlay lee el archivo.',
    'overlay.conflict.step3Alt': 'Cabecera del sitio: Overlay en lugar de wakfu.log',
    'overlay.conflict.action': 'Pasar al modo overlay',
    'liveTrackingBlocked.badge': 'Importante',
    'liveTrackingBlocked.title': 'Seguimiento en directo bloqueado por Chrome',
    'liveTrackingBlocked.text':
      'Una actualización reciente de Chrome impide que el sitio lea <b>wakfu.log</b> de forma continua. Se ha cargado el contenido del archivo en el momento en que lo soltaste, pero los nuevos combates no aparecerán por sí solos.',
    'liveTrackingBlocked.solution':
      'Mientras Chrome publica una corrección, usa el <b>overlay</b> para el seguimiento en directo, o arrastra y suelta de nuevo <b>wakfu.log</b> para cargar lo que se haya añadido desde entonces.',
    'liveTrackingBlocked.action': 'Usar el overlay',
    'liveTrackingBlocked.actionVerb': 'Usar',
    'liveTrackingBlocked.collapse': 'Contraer',
    'liveTrackingBlocked.expand': 'Desplegar',
    'overlay.download.title': 'Overlay de escritorio',
    'overlay.download.intro':
      'Una pequeña aplicación para descargar en tu ordenador, que muestra el medidor de daños y tu seguimiento directamente encima del juego, vinculada a esta cuenta.',
    'overlay.download.unsupportedMac':
      'El overlay solo funciona en Windows y Linux: no existe versión para macOS.',
    'overlay.download.unsupportedOther':
      'El overlay solo funciona en ordenadores con Windows y Linux: abre esta página desde el PC en el que juegas.',
    'overlay.download.platformLabel': 'Sistema',
    'overlay.download.platform.windows': 'Windows',
    'overlay.download.platform.linux': 'Linux',
    'overlay.download.windowsAction': 'Descargar para Windows',
    'overlay.download.windowsStep1':
      'Ejecuta wakfu-companion-overlay.exe, no hay nada que instalar ni descomprimir.',
    'overlay.download.windowsStep2':
      'Si Windows muestra «Windows protegió su PC», haz clic en «Más información» y luego en «Ejecutar de todas formas».',
    'overlay.download.pairStep':
      'En el primer inicio, el overlay muestra un código: confírmalo en este sitio para vincularlo a tu cuenta.',
    'overlay.download.linuxCommandLabel':
      'Instalación en un solo comando, para pegar en un terminal:',
    'overlay.download.copy': 'Copiar',
    'overlay.download.copied': '¡Copiado!',
    'overlay.download.copyTooltip': 'Copiar el comando',
    'overlay.download.linuxStep1':
      'El script descarga la última versión, comprueba su integridad, la instala en ~/.local/bin y la añade al menú de aplicaciones, sin permisos de administrador.',
    'overlay.download.linuxStep2':
      'Después, el overlay se inicia solo; más adelante, encuéntralo en el menú de aplicaciones («Wakfu Companion Overlay»).',
    'overlay.download.linuxScriptAction': 'Descargar el script de instalación',
    'overlay.download.linuxScriptTooltip':
      'El mismo script que el comando de arriba, ejecútalo con: sh install-wakfu-companion-overlay.sh',
    'overlay.download.linuxBinaryAction': 'Solo el binario',
    'overlay.download.linuxBinaryTooltip':
      'El programa sin instalación: hazlo ejecutable (chmod +x wakfu-companion-overlay, o Propiedades → Permitir ejecutar) y luego ejecútalo.',
    'overlay.download.size': '{{n}} MB',
    'overlay.download.version': 'Versión {{version}}',
    'overlay.download.versionDated': 'Versión {{version}} del {{date}}',
    'overlay.download.versionUnavailable': 'Número de versión no disponible por ahora',
    'overlay.download.notes': 'novedades',
    'overlay.download.autoUpdate': 'Después, el overlay se actualiza solo.',
    'auth.login.panelTitle': 'Iniciar sesión',
    'auth.login.panelTitleConnected': 'Inicio de sesión',
    'auth.login.intro':
      'Inicia sesión con Discord o Google para recuperar tus ajustes, personajes y seguimiento en todos tus dispositivos.',
    'auth.login.discord': 'Discord',
    'auth.login.google': 'Google',
    'auth.login.introConnected':
      'Has iniciado sesión con {{provider}}. Tus ajustes, tus personajes y tu seguimiento te acompañan en todos tus dispositivos.',
    'auth.login.linked': 'Vinculado',
    'auth.login.consent': 'Al iniciar sesión, aceptas las {{terms}} y la {{privacy}}.',
    'auth.login.consentTerms': 'condiciones de uso',
    'auth.login.consentPrivacy': 'política de privacidad',
    'auth.login.guestNote':
      'Iniciar sesión es opcional: sin cuenta la aplicación funciona exactamente igual y todos tus datos permanecen en este navegador.',

    'auth.error.cancelled': 'Inicio de sesión cancelado.',
    'auth.error.state':
      'La solicitud de inicio de sesión ha caducado o no se ha podido verificar. Inténtalo de nuevo.',
    'auth.error.rateLimited': 'Demasiados intentos. Vuelve a intentarlo en unos minutos.',
    'auth.error.emailTakenDiscord':
      'Este correo ya lo usa una cuenta creada con Discord. Inicia sesión con Discord.',
    'auth.error.emailTakenGoogle':
      'Este correo ya lo usa una cuenta creada con Google. Inicia sesión con Google.',
    'auth.error.emailTaken': 'Este correo ya lo usa una cuenta creada con otro proveedor.',
    'auth.error.generic': 'No se ha podido iniciar sesión. Inténtalo de nuevo.',
    'auth.error.sync': 'La sincronización de datos ha fallado. Inténtalo más tarde.',
    'auth.error.logoutUnsynced':
      'Algunos cambios aún no han llegado a tu cuenta: borrar ahora los datos de este dispositivo los perdería. Inténtalo de nuevo cuando vuelva la sincronización, o cierra sesión sin borrar.',

    'auth.account.identity': 'Identidad',
    'auth.account.deviceTitle': 'Este dispositivo',
    'auth.account.name': 'Nombre mostrado',
    'auth.account.noName': 'Sin definir',
    'auth.account.email': 'Correo electrónico',
    'auth.account.noEmail': 'No facilitado',
    'auth.account.providers': 'Accesos vinculados',
    'auth.account.singleProviderHint':
      'Una cuenta usa un solo proveedor: vuelve a iniciar sesión siempre con el indicado arriba.',
    'auth.account.sessions': 'Dispositivos conectados',
    'auth.account.sessionsCountOne': '{{count}} dispositivo',
    'auth.account.sessionsCountMany': '{{count}} dispositivos',
    'auth.account.refresh': 'Actualizar',
    'auth.account.sessionsLoading': 'Cargando…',
    'auth.account.sessionsEmpty': 'Ninguna sesión activa.',
    'auth.account.currentSession': 'este dispositivo',
    'auth.account.lastUsed': 'Última actividad: {{date}}',
    'auth.account.revoke': 'Cerrar sesión en este dispositivo',
    'auth.account.revokeAll': 'Cerrar sesión en todos los dispositivos',
    'auth.account.unknownDevice': 'Dispositivo desconocido',
    'auth.account.data': 'Mis datos',
    'auth.account.dataText':
      'Tus ajustes, personajes, seguimiento y filtros de chat pueden guardarse en tu cuenta. El contenido del chat del juego nunca sale de este dispositivo.',
    'auth.account.export': 'Exportar (archivo)',
    'auth.account.exporting': 'Preparando la exportación…',
    'auth.account.exportTooltip':
      'Descarga un archivo JSON con la configuración de este dispositivo y, si has iniciado sesión, todo lo que tu cuenta contiene en nuestros servidores: identidad, sesiones, historial completo.',
    'auth.account.exportFailed':
      'La exportación ha fallado (no se pudo contactar con el servidor). No se ha generado ningún archivo: inténtalo de nuevo.',
    'auth.account.syncNow': 'Sincronizar ahora',
    'auth.sync.idle': 'Configuración actualizada en tu cuenta',
    'auth.sync.pending': 'Cambios pendientes de envío',
    'auth.sync.syncing': 'Sincronizando…',
    'auth.sync.error':
      'Sincronización no disponible ahora mismo — tus datos siguen guardados en este dispositivo',
    'auth.sync.lastSynced': 'última sincronización a las {{date}}',
    'auth.sync.historyQuota':
      'El historial ya no se envía: tu cuenta ha alcanzado su límite de combates registrados. No se pierde nada — los nuevos elementos quedan en espera en este dispositivo.',
    'auth.account.danger': 'Cuenta',
    'auth.account.logout': 'Cerrar sesión',
    'auth.account.delete': 'Eliminar mi cuenta',
    'auth.account.deleteConfirm': '¿Eliminar definitivamente la cuenta?',
    'auth.account.logoutConfirm': '¿Cerrar sesión en este navegador?',
    'auth.account.logoutWipeConfirm': '¿Cerrar sesión y borrar los datos de este navegador?',
    'auth.account.revokeConfirm': '¿Cerrar sesión en este dispositivo?',
    'auth.account.revokeAllConfirm': '¿Cerrar sesión en todos los dispositivos, incluido este?',
    'auth.account.wipeLocal': 'Eliminar los datos de este dispositivo',
    'auth.account.wipeLocalConfirm': '¿Borrar todos los datos de este dispositivo?',
    'auth.account.wipeLocalHint':
      'Ajustes, personajes, seguimiento, historial local, filtros de chat y archivo recordado: la aplicación empieza de cero en este dispositivo. Sin efecto sobre una posible cuenta.',
    'auth.account.logoutWipeLocal':
      'Al cerrar sesión, borrar los datos de mi cuenta de este navegador (perfil, personajes, seguimiento, filtros de chat, disposición)',
    'auth.account.logoutWipeLocalHint':
      'Útil en un ordenador compartido. Por defecto, estos datos permanecen en este dispositivo tras cerrar sesión y la aplicación sigue funcionando en modo invitado. Siguen en tu cuenta y vuelven en el próximo inicio de sesión.',
    'auth.account.deleteLocalToo':
      'Borrar también los datos de este dispositivo (ajustes, personajes, seguimiento, historial local, archivo recordado)',
    'auth.account.deleteHint':
      'La eliminación borra definitivamente la cuenta y todos los datos asociados en el servidor. Los datos de este navegador se conservan, salvo que actives la opción de arriba: en ese caso la aplicación empieza de cero en este dispositivo.',

    'auth.migration.title': 'Tus datos',
    'auth.migration.uploadText': '¿Quieres guardar los datos de este navegador en tu cuenta?',
    'auth.migration.uploadAction': 'Guardar en la cuenta',
    'auth.migration.later': 'Más tarde',
    'auth.migration.downloadText':
      'Tu cuenta contiene datos guardados. ¿Quieres recuperarlos en este dispositivo?',
    'auth.migration.downloadAction': 'Recuperar en este dispositivo',
    'auth.migration.conflictText':
      'Este navegador y tu cuenta contienen datos. ¿Cuáles quieres conservar? Los otros serán reemplazados.',
    'auth.migration.conflictHint':
      'No se fusiona nada automáticamente: exporta antes tus datos a un archivo si quieres conservar una copia de ambos.',
    'auth.migration.keepLocal': 'Conservar los de este navegador',
    'auth.migration.keepRemote': 'Conservar los de la cuenta',
    'auth.migration.remoteUpdatedAt': 'Datos de la cuenta guardados el {{date}}.',

    'legal.notice.title': 'Aviso legal',
    'legal.notice.body':
      'Última actualización: 20 de septiembre de 2026\n\n## 1. Editor\n\nOumbra, desarrollador independiente — proyecto personal sin ánimo de lucro. Contacto: contact@wakfu-companion.com\n\n## 2. Alojamiento\n\nLa aplicación y su interfaz de programación están alojadas por Cloudflare, Inc. (101 Townsend Street, San Francisco, CA 94107, Estados Unidos). Los datos de cuenta se almacenan en una base de datos PostgreSQL gestionada por Databricks, Inc., operador del servicio Neon (160 Spear Street, Suite 1300, San Francisco, CA 94105, Estados Unidos), en servidores situados en el Reino Unido (región de Londres), país reconocido por la Comisión Europea como garante de un nivel de protección adecuado (decisión de adecuación del 21 de diciembre de 2025, válida hasta 2031). Estos proveedores pueden registrar información técnica estándar (dirección IP, user-agent) según sus propias políticas.\n\n## 3. Propiedad intelectual\n\n«Wakfu» y todos los elementos del juego (nombres, imágenes, universo) son propiedad de Ankama Games. Wakfu Companion no está editado, alojado ni aprobado por Ankama y no mantiene ningún vínculo con dicha empresa. Los iconos de objetos y monstruos mostrados proceden de proyectos comunitarios de terceros (ver wakassets) y de los servidores oficiales del juego, utilizados con fines meramente ilustrativos y no comerciales. El overlay de escritorio incorpora además elementos de interfaz, iconos de hechizos y retratos de clase procedentes del juego, que siguen siendo propiedad de Ankama Games y solo sirven para reproducir el aspecto del juego por encima de su ventana. Cualquier contenido perteneciente a Ankama será retirado a simple solicitud suya, dirigida a la dirección de contacto indicada más abajo.\n\n## 4. Código fuente\n\nEste proyecto está disponible en GitHub en github.com/oumbra/wakfu-companion.\n\n## 5. Contacto\n\nPara cualquier pregunta relacionada con este aviso legal, escribe a contact@wakfu-companion.com o abre una issue en el repositorio de GitHub.',
    'privacy.notice.title': 'Política de privacidad',
    'privacy.notice.body':
      'Última actualización: 28 de noviembre de 2026\n\n## 1. Datos personales\n\nWakfu Companion se usa <b>sin cuenta</b> (modo por defecto) o <b>con cuenta</b>, a tu elección. Sin cuenta no conservamos ningún dato personal: todo permanece en tu navegador, salvo los registros técnicos estándar (dirección IP, user-agent) que nuestros proveedores de alojamiento puedan generar para cualquier solicitud, como en cualquier sitio web (ver «Alojamiento» más abajo), y el recuento antiabusos descrito en el punto 1.2 (huella seudonimizada de tu dirección IP, durante unos minutos), que afecta a cualquier visitante. Con cuenta, los datos descritos en el punto 1.2 se conservan además en nuestros servidores. Wakfu Companion existe también como overlay de escritorio (una aplicación nativa para Windows y Linux, con código fuente público en github.com/Oumbra/wakfu-companion-overlay) que lee el mismo archivo wakfu.log y alimenta la misma cuenta: lo que hace de particular se describe en el punto 1.4.\n\nEl contenido del chat del juego <b>nunca</b> se envía a nuestros servidores, con o sin sesión iniciada: contiene mensajes de otros jugadores que no han dado ningún consentimiento. Del mismo modo, el propio archivo wakfu.log nunca se sube.\n\n## 1.1 Modo invitado (por defecto)\n\nTus ajustes, personajes declarados, historial de combates, lista de seguimiento y la referencia al archivo wakfu.log seleccionado se guardan únicamente en el almacenamiento local de tu navegador (localStorage / IndexedDB). Estos datos nunca salen de tu dispositivo.\nLa aplicación lee tu archivo wakfu.log localmente, mediante la API File System Access de tu navegador, para extraer kamas, XP, combates y chat. Este procesamiento es totalmente local: el contenido del archivo nunca se envía a ningún sitio.\n\n## 1.2 Modo conectado\n\nSi decides crear una cuenta, el inicio de sesión se realiza exclusivamente mediante Discord o Google: no gestionamos, recibimos ni almacenamos ninguna contraseña. Se conservan entonces en nuestros servidores: tu correo electrónico verificado y el nombre mostrado facilitados por el proveedor, tu identificador de cuenta en ese proveedor, la fecha de tus sesiones y el navegador/sistema utilizado, tu historial de combates, compras, intercambios y extracciones de pacto (sin límite, a diferencia del modo invitado — un combate se registra con el nombre, la clase y los daños, curas y hechizos de cada participante, aliados incluidos, por tanto potencialmente otros jugadores), así como tus datos de configuración (perfil, personajes, lista de seguimiento, filtros de búsqueda del chat, correcciones manuales de atribución de daños y objetos, preferencias de visualización), sincronizados automáticamente con tu cuenta mientras mantengas la sesión iniciada. A ello se suma un indicador «historial recuperado por el overlay: sí/no», que se activa cuando el overlay de escritorio (punto 1.4) confirma haber recuperado la totalidad de tu historial en línea: sirve únicamente para avisar por correo electrónico, antes del cierre del servicio en línea, a las cuentas que aún no hayan recuperado su historial, y desaparece con la cuenta. Un intercambio registrado en el historial lleva el nombre del personaje con el que intercambiaste, como cualquier registro de transacción; del mismo modo, tus filtros de chat, que tú mismo creas, pueden contener el apodo de un jugador si decides seguir sus mensajes en particular — nunca el contenido de los mensajes en sí, que como se ha dicho nunca se transmite (ver punto 1); y tus correcciones manuales de atribución (reasignar un daño o un objeto a otro personaje) llevan el nombre del personaje en cuestión, que puede ser el de otro jugador. Se instalan entonces tres cookies estrictamente necesarias —la que te mantiene conectado, una cookie anti-CSRF y una cookie temporal durante la redirección a Discord o Google—, descritas, junto con la cookie común a todos los visitantes, en el punto 2.1. Para impedir los intentos de inicio de sesión automatizados y la extracción de nuestro referencial por automatismos, nuestros servidores cuentan además, por dirección IP, las solicitudes recibidas en las páginas de inicio de sesión y en la emisión del token de aplicación (punto 2.1 — cualquier visitante, aproximadamente una vez cada 12 horas): solo se registra en nuestra base de datos una huella seudonimizada de la dirección (resumen con clave secreta, no reversible) durante una ventana de 10 minutos, sin vincularse nunca a tu cuenta ni usarse para otros fines. Por el mismo motivo, las escrituras de historial, las consultas de estadísticas, el guardado de ajustes y la confirmación de recuperación del historial por el overlay también se cuentan por cuenta (identificador de la cuenta, sin la dirección IP), en la misma tabla y durante la misma ventana de 10 minutos.\n\n## 1.3 Bases legales\n\nEl tratamiento de los datos del modo conectado se apoya en dos fundamentos distintos (artículo 6 del RGPD): la ejecución del contrato que te vincula con nosotros desde la creación de una cuenta, para todo lo que nos pidas explícitamente conservar (perfil, personajes, lista de seguimiento, historial, filtros de chat); y nuestro interés legítimo en garantizar la seguridad y el buen funcionamiento del servicio, para los datos técnicos de conexión (fecha de las sesiones, navegador/sistema, país y navegador/sistema de una solicitud de emparejamiento del overlay, y el recuento temporal por dirección IP y por cuenta descrito en el punto 1.2) — necesarios para detectar un uso abusivo, diagnosticar un incidente y permitirte reconocer y revocar un dispositivo conectado a tu cuenta. Estos mismos fundamentos se aplican al overlay de escritorio (punto 1.4), que no es más que otra forma de alimentar tu cuenta.\nLos nombres de otros jugadores que figuran en tu historial (participantes en un combate, contraparte de un intercambio) o en tus filtros de chat y correcciones de atribución se tratan sobre la base de nuestro interés legítimo (artículo 6.1.f del RGPD): devolverte un historial fiel, como cualquier registro de partida o de transacción. Este interés se pondera con el suyo: se trata de apodos de juego ya visibles para todos los jugadores presentes, sin ningún mensaje de chat ni ningún otro dato sobre ellos, conservados únicamente en el historial de la cuenta que los encontró, accesibles solo a su titular y nunca hechos públicos. Cualquier jugador puede solicitar la retirada de su apodo escribiéndonos a contact@wakfu-companion.com (ver punto 6). El apodo retirado se sustituye entonces en todos los historiales y se conserva, solo, en una lista de oposición, para que ninguna sincronización posterior lo haga reaparecer.\n\n## 1.4 Overlay de escritorio\n\nEl overlay de escritorio es una aplicación que se instala en tu ordenador, distinta del sitio web, que lee el mismo archivo wakfu.log con el mismo analizador. Solo se lee ese archivo, en tu ordenador; como en el sitio web, el contenido del chat nunca se envía ni se escribe en disco, y el propio archivo nunca se sube. El overlay no conoce ni tu correo electrónico ni tu contraseña: se vincula a tu cuenta mediante un código de emparejamiento de un solo uso, válido durante 5 minutos, que confirmas en el sitio web, y luego conserva un token de sesión en el llavero de tu sistema (Administrador de credenciales en Windows, Secret Service en Linux) o, en su defecto, en un archivo local. Para ayudarte a detectar una solicitud que no venga de ti, nuestros servidores conservan, mientras dura esa solicitud, el país deducido por nuestro proveedor Cloudflare (nunca la dirección IP) y el navegador/sistema, truncado, del dispositivo que la emitió: se muestran en la página de confirmación y se borran al caducar la solicitud (a más tardar en la purga diaria). Este token tiene la misma duración que la cookie del sitio: 30 días móviles, con un límite de 180 días tras el emparejamiento, aunque se renueve (ver punto 5); el overlay puede renovarlo por sí mismo durante ese tiempo (un token nuevo sustituye al anterior, sin nuevo emparejamiento). Ese dispositivo aparece entre tus sesiones activas en la pestaña «Inicio de sesión» del perfil y puede revocarse allí en cualquier momento.\nMientras no haya ninguna cuenta emparejada, nada sale de tu ordenador. Una vez emparejado, el overlay envía a nuestros servidores lo que el sitio web registraría en tu lugar en modo conectado (ver 1.2): tus combates — con el nombre, la clase, los daños, las curas y los hechizos de cada participante, aliados incluidos, por tanto potencialmente otros jugadores —, tus compras, tus intercambios (con el nombre de la otra parte), tus extracciones de pacto, tus personajes, tus ajustes de alerta y tus filtros de búsqueda del chat, además de tus contadores de seguimiento. Nunca se envía telemetría ni informes de fallos.\nUna opción de notificación de turno (solo Windows, desactivada por defecto) captura la imagen de la ventana del juego durante tus combates para reconocer el nombre de tu personaje por comparación de imágenes, localmente y sin reconocimiento de texto: esas capturas nunca se envían; solo se conserva en tu ordenador una pequeña imagen del nombre de tus personajes, hasta que la borres.\nEl overlay conserva en tu ordenador (bajo %APPDATA% en Windows, ~/.config y ~/.local/share en Linux) su configuración (incluida la ruta del archivo wakfu.log), el token de sesión, los combates en curso (borrados al terminar el combate, o en el siguiente arranque si tienen más de 24 h), los datos pendientes de envío mientras el servidor no esté disponible, sus cachés de datos de referencia e iconos, y un registro técnico conservado 14 días, nunca transmitido, que no contiene ningún nombre de personaje, ningún nombre de otro jugador ni contenido del chat (salvo que actives tú mismo el «registro detallado» para diagnosticar un problema: entonces recibe el nombre de tus personajes y la ruta del archivo, sin que por ello se envíe). Cerrar sesión borra el token — en tu ordenador y en nuestros servidores, donde se elimina la sesión —, los combates en curso, los contadores de seguimiento, la imagen de los nombres y el contenido del registro; el botón «Eliminar los datos locales» (pestaña Ajustes, sección «Cuenta», accesible también desde la pantalla de inicio de sesión) borra todo lo demás y cierra el overlay.\nEl overlay contacta con un solo servicio de terceros desde tu ordenador: GitHub (github.com), en cada arranque, para comprobar si existe una nueva versión — sin transmitir ningún identificador ni número de versión. GitHub recibe entonces tu dirección IP, como cualquier sitio que visites. Los iconos de objetos, monstruos y hechizos mostrados los sirven nuestros servidores, que los retransmiten desde el proyecto comunitario wakassets: ese proyecto no ve ni tu dirección IP ni la lista de iconos que solicitas. El overlay nunca contacta con los servidores del juego.\n\n## 1.5 Mensajes enviados por correo electrónico\n\nSi nos escribes (pregunta, ejercicio de tus derechos, informe de error), recibimos tu dirección de correo y el contenido de tu mensaje, archivos adjuntos incluidos. Solo se usan para responderte y corregir el problema señalado, sobre la base de nuestro interés legítimo en prestar soporte y garantizar el buen funcionamiento del servicio (artículo 6.1.f del RGPD), y se eliminan como máximo 12 meses después de resolver tu solicitud. El archivo wakfu.log adjunto a un informe de error se anonimiza en tu navegador antes de descargarse (botón «Informar de un error» del perfil): mensajes privados eliminados, nombres de jugador, identificadores y datos técnicos sustituidos — no se envía nada hasta que lo envíes tú mismo.\n\n## 2. Servicios de terceros\n\nLos iconos de objetos, monstruos y tipos procedentes del proyecto comunitario wakassets los sirven nuestros servidores, que los retransmiten: ese proyecto no ve ni tu dirección IP ni la lista de iconos que consultas. Solo las galerías de avatares oficiales propuestas en la página de perfil, para ilustrar tus personajes, siguen cargándose directamente por tu navegador desde static.ankama.com (sin transmitirle la página de origen): tu navegador se comunica entonces directamente con ese servidor, que recibe tu dirección IP como con cualquier imagen cargada en la web, según su propia política de privacidad. El overlay de escritorio, por su parte, recibe todos sus iconos de nuestros servidores y solo consulta GitHub, en cada arranque, para sus actualizaciones (ver 1.4). Si inicias sesión, Discord o Google trata tu solicitud según su propia política de privacidad. Por último, para reservar nuestro referencial de datos del juego al sitio y al overlay, el sitio comprueba como máximo una vez cada 12 horas que la solicitud procede de un navegador y no de un automatismo, mediante Cloudflare Turnstile, un servicio de nuestro proveedor de alojamiento Cloudflare: analiza señales técnicas de tu navegador, sin prueba que resolver en la mayoría de los casos y sin cookies (solo conserva, en el almacenamiento local de su propio dominio, un token técnico de verificación), según la política de privacidad de Cloudflare; nuestros servidores depositan después una cookie técnica estrictamente necesaria (wc_app, 12 horas, sin datos personales) que te evita repetir esa comprobación.\n\n## 2.1 Cookies\n\nEl sitio deposita como máximo cuatro cookies, todas estrictamente necesarias para el funcionamiento del servicio (técnicas, no publicitarias, sin rastreo ni datos personales), lo que las exime de consentimiento: wc_app (12 horas, cualquier visitante) acredita que se ha superado la comprobación Turnstile descrita arriba; __Host-wc_session (30 días móviles, prorrogados con cada uso, como máximo 180 días tras el inicio de sesión) te mantiene conectado; __Host-wc_csrf (misma duración) impide que otro sitio actúe en tu nombre; __Host-wc_oauth_state (10 minutos) vincula la redirección a Discord o Google con tu navegador. Las dos cookies de conexión pueden revocarse en cualquier momento desde la pestaña «Inicio de sesión» del perfil (ver también el punto 5 para los plazos).\n\n## 3. Alojamiento\n\nLa aplicación y su interfaz de programación están alojadas por Cloudflare, Inc. (101 Townsend Street, San Francisco, CA 94107, Estados Unidos). Los datos de cuenta se almacenan en una base de datos PostgreSQL gestionada por Databricks, Inc., operador del servicio Neon (160 Spear Street, Suite 1300, San Francisco, CA 94105, Estados Unidos), en servidores situados en el Reino Unido (región de Londres), país reconocido por la Comisión Europea como garante de un nivel de protección adecuado (decisión de adecuación del 21 de diciembre de 2025, válida hasta 2031). Estos proveedores pueden registrar información técnica estándar (dirección IP, user-agent) según sus propias políticas.\n\n## 4. Transferencias fuera de la Unión Europea\n\nLos datos de cuenta se almacenan en el Reino Unido (ver «Alojamiento» más arriba), país cubierto por una decisión de adecuación de la Comisión Europea (21 de diciembre de 2025, válida hasta 2031) que autoriza esta transferencia sin garantías adicionales; varios de nuestros proveedores son además empresas con sede en Estados Unidos, lo que implica un posible acceso administrativo desde ese país. Cloudflare, Inc., Discord, Inc. y Google LLC están cada una certificadas en el marco del Data Privacy Framework UE-Estados Unidos, un mecanismo reconocido por la Comisión Europea como garante de un nivel de protección adecuado; Databricks, Inc. (operador del servicio Neon) regula estas transferencias mediante cláusulas contractuales tipo. GitHub, Inc., empresa estadounidense, no recibe del overlay de escritorio más que tu dirección IP (comprobación de actualizaciones, ver 1.4), según su propia política de privacidad.\n\n## 5. Plazos de conservación\n\nSin cuenta, tus datos permanecen en tu navegador hasta que tú mismo los borres (botón «Eliminar los datos de este dispositivo» de la pestaña «Inicio de sesión» del perfil, o vaciando el almacenamiento del navegador) — o, para el overlay de escritorio, en tu ordenador, con los plazos propios de cada archivo descritos en el punto 1.4: no conservamos ninguna copia, por lo que no hay nada que podamos conservar ni borrar en tu lugar.\n\nCon cuenta, tus datos de configuración, tu historial y tu información de sesión (fecha, navegador/sistema, dispositivos emparejados mediante el overlay) se conservan mientras tu cuenta esté activa. Una cuenta sin ninguna actividad durante <b>12 meses consecutivos</b> (ninguna conexión al sitio, ningún uso del overlay emparejado) se <b>elimina automáticamente</b>, junto con todos estos datos, exactamente como si la hubieras eliminado tú mismo. No enviamos ningún correo de aviso: este plazo es la única información, y basta con conectarte para reiniciarlo. Para las cuentas existentes en la fecha de esta política, el plazo cuenta desde esa fecha. La cookie de conexión del sitio y el token de sesión del overlay de escritorio (ver 1.2 y 1.4) caducan ambos automáticamente a los 30 días móviles, prorrogados con cada uso, y como máximo 180 días después del inicio de sesión o del emparejamiento inicial. Los datos de una solicitud de emparejamiento del overlay (país, navegador/sistema, ver 1.4) se borran al caducar la solicitud, 5 minutos después, y a más tardar en la purga diaria. Una sesión caducada, o que hayas revocado, desaparece de inmediato de la pestaña «Inicio de sesión» del perfil y su rastro (fecha, navegador/sistema) se borra de nuestros servidores 30 días después. El recuento antiabusos por dirección IP y por cuenta (punto 1.2) se borra al cabo de una ventana de 10 minutos. El volumen total de tu historial, un simple número de bytes que sirve para limitar el espacio que ocupa cada cuenta, se conserva mientras exista la cuenta. En cualquier caso, eliminar tu cuenta (pestaña «Inicio de sesión» del perfil) borra de inmediato y sin demora todos estos datos, tal como se describe a continuación.\nPor defecto, cerrar sesión no borra la copia de tus datos de configuración que este navegador guarda en local, a diferencia del overlay de escritorio, que borra la suya al cerrar sesión (ver 1.4). En un ordenador compartido, activa antes de cerrar sesión la opción «Al cerrar sesión, borrar los datos de mi cuenta de este navegador» de la pestaña «Inicio de sesión» del perfil, o utiliza después el botón «Eliminar los datos de este dispositivo», disponible en esa misma página en cuanto hayas cerrado sesión.\n\n## 6. Tus derechos\n\nEl RGPD te otorga varios derechos sobre tus datos personales, ejercitables en cualquier momento escribiendo a contact@wakfu-companion.com o, cuando sea posible, directamente desde la aplicación.\n<b>Derecho de acceso</b>: obtener una copia de los datos que te conciernen. El botón «Exportar» de la pestaña «Inicio de sesión» del perfil descarga al instante, en un solo archivo, todo lo que conservamos: tus datos de configuración (perfil, personajes, lista de seguimiento, filtros de chat, correcciones de atribución, preferencias de visualización), tu dirección de correo electrónico y tu nombre mostrado, tus identificadores en Discord o Google, tus sesiones (incluidas las revocadas o caducadas cuyo rastro aún no se ha borrado) y todo tu historial de combates, compras, intercambios y extracciones de pacto. También puedes escribirnos a contact@wakfu-companion.com: te responderemos en el plazo de un mes previsto por el RGPD.\n<b>Derecho de rectificación</b>: corregir un dato inexacto — directamente desde tu perfil para los datos de configuración, o escribiéndonos para el resto.\n<b>Derecho de supresión</b>: eliminar tu cuenta y todos los datos asociados — botón «Eliminar mi cuenta» de la pestaña «Inicio de sesión» del perfil.\n<b>Derecho a la portabilidad</b>: recuperar tus datos en un formato reutilizable — el archivo JSON que genera el botón «Exportar» contiene todos los datos indicados arriba en un formato estructurado, de uso común y legible por máquina.\n<b>Derecho a la limitación del tratamiento</b> y <b>derecho de oposición</b>: escríbenos para solicitar la limitación de un tratamiento u oponerte a él; responderemos caso por caso según la naturaleza de la solicitud.\n\nSin cuenta no poseemos ningún dato personal tuyo: sigues siendo el único responsable de los datos almacenados localmente, que puedes borrar en cualquier momento con el botón «Eliminar los datos de este dispositivo» de la pestaña «Inicio de sesión» del perfil (ofrecido también, como opción, al eliminar una cuenta) o vaciando el almacenamiento de tu navegador y, para el overlay de escritorio, con el botón «Eliminar los datos locales» (ver 1.4).\n\n## 7. Preguntas y reclamaciones\n\nPara cualquier pregunta relacionada con esta política de privacidad, escribe a contact@wakfu-companion.com o abre una issue en el repositorio de GitHub github.com/oumbra/wakfu-companion. También tienes derecho a presentar una reclamación ante la autoridad de control francesa de protección de datos (CNIL), en www.cnil.fr.',

    'terms.notice.title': 'Condiciones generales de uso',
    'terms.notice.body':
      'Última actualización: 23 de septiembre de 2026\n\n## 1. Objeto\n\nLas presentes condiciones generales de uso (CGU) regulan el uso de Wakfu Companion, una aplicación web gratuita, desarrollada como proyecto personal sin ánimo de lucro, sin vínculo con Ankama, así como de su overlay de escritorio (una aplicación nativa para Windows y Linux, publicada bajo licencia MIT en github.com/Oumbra/wakfu-companion-overlay, en adelante «el overlay»), que se vincula a la misma cuenta. Al utilizar la aplicación o el overlay, aceptas estas CGU, así como la política de privacidad.\n\n## 2. Descripción del servicio y posición respecto a Ankama\n\nWakfu Companion es una herramienta estrictamente pasiva: lee localmente, mediante la API File System Access de tu navegador, el archivo de texto (wakfu.log) que el cliente oficial del juego ya escribe en tu disco, sin conectarse nunca a él, modificarlo ni interactuar de ninguna forma con el cliente del juego. La aplicación no desencadena ni asiste ninguna acción de juego; no incorpora ningún bot, macro ni automatización.\n\nEl overlay lee el mismo archivo wakfu.log, en tu ordenador, y muestra lo que extrae de él por encima de la ventana del juego. Como la aplicación, nunca se conecta a los servidores de Ankama, no lee la memoria del cliente, no modifica ninguno de sus archivos y nunca juega en tu lugar. Dos funciones opcionales van, sin embargo, más allá de la simple lectura del archivo: los atajos «Invitar» y «Seguir», así como la respuesta a una alerta de chat, escriben por ti un comando en el chat del juego (una pulsación de teclado simulada, que tú mismo desencadenas cada vez); la notificación de turno (Windows, desactivada por defecto) lee la imagen de la ventana del juego durante un combate para reconocer el nombre de tu personaje. Nada de esto sale de tu ordenador (ver la política de privacidad).\n\nLas condiciones generales de uso de Ankama prohíben, entre otras cosas, el uso de bots, de software de automatización y de cualquier programa no autorizado que se ejecute junto con el juego, la modificación de los archivos del juego y el uso de cualquier medio de conexión a los juegos no propuesto ni aceptado por Ankama. Consideramos que la lectura local de un archivo ya producido por el propio juego, sin conectarse a él ni modificarlo, se distingue de esas prácticas; las dos funciones opcionales del overlay descritas arriba se acercan más a ellas, y sigues siendo libre de no utilizarlas. Esta es una valoración nuestra, y no constituye ni una autorización de Ankama ni un compromiso por nuestra parte sobre la conformidad de tu uso. Es tu cuenta de juego la que está en juego, no la nuestra: te corresponde a ti consultar por tu cuenta las condiciones generales de uso vigentes de Ankama (wakfu.com) y asegurarte de que tu uso de Wakfu Companion las respeta.\n\n## 3. Ausencia de garantía sobre los datos mostrados\n\nLas estadísticas, nombres de objetos o monstruos, imágenes y demás información mostrada proceden del análisis del archivo wakfu.log y de un catálogo de datos del juego que mantenemos, tanto en el sitio web como en el overlay; pueden contener errores o aproximaciones, o estar temporalmente no disponibles, especialmente tras una actualización del juego. Se ofrecen con fines meramente informativos, sin garantía de exactitud, integridad o fiabilidad.\n\nEste catálogo tiene dos orígenes. Los objetos y recetas proceden de los datos que Ankama pone a disposición de los desarrolladores bajo la Licencia de uso de datos de WAKFU, para un uso personal y no comercial; la mención que exige figura al pie de cada página. Los monstruos, familias de monstruos, mazmorras y tablas de botín, que Ankama no publica bajo esa licencia, los hemos elaborado a partir de la información pública del propio juego, principalmente su enciclopedia integrada. Todos estos datos, como las imágenes del juego mostradas, siguen siendo propiedad de Ankama y se corrigen o retiran a simple solicitud suya (ver el aviso legal).\n\nCon una cuenta, tu historial de combates y los perfiles de personaje asociados se conservan en nuestros servidores. Reproducen información del juego (grabaciones de partidas, perfiles de personaje) cuya propiedad se reserva Ankama en sus condiciones de uso: los conservamos únicamente para tu uso, no los publicamos, no los cruzamos entre cuentas y los eliminamos junto con tu cuenta (ver la política de privacidad).\n\n## 4. Limitación de responsabilidad\n\nWakfu Companion se ofrece «tal cual», sin garantía de ningún tipo. En la medida permitida por la ley aplicable, no podremos ser considerados responsables de ningún daño directo o indirecto derivado del uso o de la imposibilidad de usar la aplicación o el overlay, de un dato erróneo mostrado, de una interrupción del servicio, o de una consecuencia de tu uso sobre tu cuenta de juego (ver punto 2).\n\n## 5. Disponibilidad y evolución del servicio\n\nWakfu Companion es un proyecto personal voluntario, desarrollado en nuestro tiempo libre. Nos reservamos el derecho de suspender, modificar o interrumpir la totalidad o parte del servicio en cualquier momento, sin previo aviso ni obligación de mantenimiento. Tus datos siguen siendo tuyos: el botón «Exportar» de la pestaña «Inicio de sesión» del perfil te permite guardar en cualquier momento una copia completa en un archivo (la configuración de este dispositivo y, con cuenta, todo lo que conservamos — ver la política de privacidad), mientras la aplicación siga siendo accesible. En caso de interrupción definitiva del servicio, procuraremos anunciarlo con antelación y dejarte tiempo para recuperar así los datos de tu cuenta. El overlay comprueba en cada arranque si existe una nueva versión y te propone instalarla; una versión antigua puede dejar de funcionar con el servicio sin previo aviso. Su código fuente se publica bajo licencia MIT, que regula su copia y modificación.\n\n## 6. Edad mínima\n\nEl modo invitado, sin cuenta ni dato transmitido — tanto en el sitio web como en el overlay mientras no haya ninguna cuenta emparejada —, es accesible sin ninguna restricción de edad. Crear una cuenta implica, en cambio, la transmisión de una dirección de correo electrónico a través de Discord o Google (ver la política de privacidad): conforme a la normativa francesa, un menor de 15 años solo puede crear una cuenta con el consentimiento de un titular de la patria potestad.\n\n## 7. Eliminación de la cuenta y conductas prohibidas\n\nPuedes eliminar tu cuenta en cualquier momento desde la pestaña «Inicio de sesión» del perfil (ver la política de privacidad). Nos reservamos el derecho de suspender o eliminar una cuenta en caso de uso fraudulento, de intento de vulnerar la seguridad del servicio, o de incumplimiento de estas CGU.\n\n## 8. Ley aplicable y contacto\n\nEstas CGU se rigen por la legislación francesa. Para cualquier pregunta, escribe a contact@wakfu-companion.com.',

    'seo.title.main':
      'Wakfu Companion — Tracker de combate, historial y seguimiento en tiempo real',
    'seo.description.main':
      'Wakfu Companion, la app compañera gratuita para Wakfu: medidor de daño en tiempo real (damage meter), historial de combates, kamas, XP, botín y chat, leyendo tu wakfu.log en directo en el navegador.',
    'seo.title.profile': 'Perfil — Wakfu Companion',
    'seo.description.profile':
      'Perfil de Wakfu Companion: plantilla de personajes, alertas sonoras, lista de seguimiento y preferencias de visualización.',
    'seo.title.legalNotice': 'Aviso legal — Wakfu Companion',
    'seo.description.legalNotice':
      'Aviso legal de Wakfu Companion: editor, alojamiento, propiedad intelectual y contacto.',
    'seo.title.privacyPolicy': 'Política de privacidad — Wakfu Companion',
    'seo.description.privacyPolicy':
      'Política de privacidad de Wakfu Companion: datos recopilados, modo invitado local, cuenta opcional y tus derechos.',
    'seo.title.termsOfService': 'Condiciones de uso — Wakfu Companion',
    'seo.description.termsOfService':
      'Condiciones generales de uso de Wakfu Companion: descripción del servicio, posición respecto a Ankama, garantías y responsabilidad.',
    'nativePair.title': 'Conectar el overlay',
    'nativePair.intro':
      'Escribe el código que muestra el overlay de Wakfu Companion en tu ordenador:',
    'nativePair.warning':
      'Confirma solo si acabas de iniciar tú mismo el overlay de Wakfu Companion en tu ordenador y este código aparece en él. Nunca confirmes un código recibido por mensaje.',
    'nativePair.codePlaceholder': 'Código del overlay',
    'nativePair.info.title': 'Detalles de la solicitud de emparejamiento',
    'nativePair.info.loading': 'Comprobando el código…',
    'nativePair.info.country': 'País',
    'nativePair.info.device': 'Dispositivo',
    'nativePair.info.age': 'Solicitado',
    'nativePair.info.unknown': 'Desconocido',
    'nativePair.info.tor': 'Red Tor',
    'nativePair.info.ageSeconds': 'hace {{n}} s',
    'nativePair.info.ageMinutes': 'hace {{n}} min',
    'nativePair.info.hint':
      'Estos datos deben corresponder a tu ordenador y al momento en que iniciaste el overlay. Si no es así, no confirmes.',
    'nativePair.info.unavailable':
      'Los detalles de la solicitud no están disponibles por ahora — confirma solo si estás seguro de haber iniciado el overlay tú mismo.',
    'nativePair.errorBrowserSessionRequired':
      'Esta confirmación debe hacerse desde un navegador con sesión iniciada en tu cuenta, no desde el overlay.',
    'nativePair.confirm': 'Confirmar',
    'nativePair.confirming': 'Conectando…',
    'nativePair.success': '¡Overlay conectado! Puedes cerrar esta página.',
    'nativePair.errorInvalid':
      'Este código es inválido, ha expirado, o ya se usó — reinicia el emparejamiento desde el overlay.',
    'nativePair.errorGeneric': 'Ocurrió un error, inténtalo de nuevo.',
    'nativePair.loginPrompt': 'Inicia sesión para confirmar el emparejamiento.',
    'nativePair.errorRateLimited':
      'Demasiados intentos — espera unos minutos antes de volver a intentarlo.',
  },
  pt: {
    'date.today': 'Hoje',
    'date.yesterday': 'Ontem',
    'date.dayBeforeYesterday': 'Anteontem',
    'setup.dropTitle': 'ARRASTE « wakfu.log » AQUI',
    'setup.dropSub': 'ou clique para procurar seus arquivos',
    'setup.hint.button': 'Dica',
    'setup.hint.tooltip': 'Onde encontrar esse arquivo?',
    'setup.hint.alt':
      'Captura de tela do explorador de arquivos mostrando a localização do arquivo wakfu.log',
    'setup.pathLabel': 'Caminho padrão:',
    'setup.reconnect.label': 'Arquivo previamente conectado:',
    'setup.reconnect.button': 'Reconectar',
    'setup.reconnect.warning':
      'O navegador exige confirmação a cada abertura, por motivos de segurança.',
    'setup.reconnect.chooseOther': 'Escolher outro arquivo',
    'setup.unsupported.message':
      'Este navegador não consegue ler o wakfu.log continuamente. Use um dos navegadores compatíveis abaixo.',
    'setup.unsupported.download': 'Baixar',
    'setup.why.link': 'Por quê?',
    'setup.why.body':
      'O Wakfu Companion precisa ler seu arquivo wakfu.log continuamente, à medida que o jogo adiciona novas linhas, para exibir seus danos, itens e chat em tempo real.<br>Um seletor de arquivos comum captura apenas uma foto fixa no momento da seleção e nunca detectaria linhas adicionadas depois. Somente a <a href="https://developer.mozilla.org/en-US/docs/Web/API/File_System_API" target="_blank">API File System Access</a> do navegador consegue manter uma conexão viva com o arquivo no seu disco — hoje ela só está disponível em navegadores baseados em Chromium (Chrome, Edge, Opera...), daí a lista de navegadores compatíveis.<br>Nenhum dado é enviado a lugar nenhum: a leitura acontece totalmente localmente, no seu navegador.',
    'setup.mobileSkip.button': 'Continuar sem arquivo de log',
    'setup.mobileSkip.loginPrompt':
      'Conecte-se com Discord ou Google para continuar sem arquivo de log — seus personagens e seu histórico continuarão acessíveis pela sua conta.',
    'setup.mobileSkip.simulatedFileName': 'Sem arquivo de log',
    'setup.overlaySkip.calloutTooltip':
      'Usa o Wakfu Overlay? Ele já lê o wakfu.log por você: continue sem arquivo.',
    'setup.overlaySkip.simulatedFileName': 'Overlay',

    'app.goHome': 'Voltar ao início',
    'app.reset': 'Reiniciar',
    'app.confirmReset': 'Reiniciar a sessão?',
    'app.changeFile': 'Trocar arquivo',
    'app.menu': 'Menu',
    'app.theme': 'Tema',
    'app.themeDark': 'Tema escuro',
    'app.themeLight': 'Tema claro',
    'app.language': 'Idioma',
    'app.gameServerUnset': 'Não especificado',
    'app.gameServerUnsetTooltip': 'Servidor de jogo não definido',
    'app.gameServerFromCharacter': 'Servidor deduzido da personagem {{name}}',
    'app.catalogUnavailable':
      'Catálogo Ankama indisponível: nomes e ícones de itens/monstros não são reconhecidos no momento.',
    'app.loading': 'Carregando...',

    'damageMeter.header': 'Combate em curso',
    'damageMeter.combatInfo': 'Informações de combate',
    'damageMeter.allies': 'Aliados',
    'damageMeter.enemies': 'Inimigos',
    'damageMeter.emptyAllies': 'Nenhum aliado causou dano ainda.',
    'damageMeter.emptyEnemies': 'Nenhum inimigo causou dano ainda.',
    'damageMeter.emptyCharactersHistory': 'Nenhum personagem causou dano.',
    'damageMeter.emptyEnemiesHistory': 'Nenhum inimigo causou dano.',
    'damageMeter.statDamage': 'Dano',
    'damageMeter.statArmor': 'Armadura',
    'damageMeter.statHeal': 'Cura',
    'damageMeter.emptyAlliesArmor': 'Nenhum aliado deu armadura ainda.',
    'damageMeter.emptyEnemiesArmor': 'Nenhum inimigo deu armadura ainda.',
    'damageMeter.emptyCharactersHistoryArmor': 'Nenhum personagem deu armadura.',
    'damageMeter.emptyEnemiesHistoryArmor': 'Nenhum inimigo deu armadura.',
    'damageMeter.emptyAlliesHeal': 'Nenhum aliado curou ainda.',
    'damageMeter.emptyEnemiesHeal': 'Nenhum inimigo curou ainda.',
    'damageMeter.emptyCharactersHistoryHeal': 'Nenhum personagem curou.',
    'damageMeter.emptyEnemiesHistoryHeal': 'Nenhum inimigo curou.',
    'damageMeter.noFight': 'Nenhum combate detectado por enquanto.',
    'damageMeter.won': 'Vitória',
    'damageMeter.lost': 'Derrota',
    'damageMeter.interrupted': 'Interrompido',
    'damageMeter.interruptedHint':
      'O jogo foi fechado durante este combate: nenhum fim de combate foi registrado (nem vitória, nem derrota).',
    'damageMeter.breach': 'Brecha',
    'damageMeter.ultimateBreach': 'Brecha máxima',
    'damageMeter.combatTab': 'Combate {{n}}',
    'damageMeter.turns': 'turnos',
    'damageMeter.minutes': 'min',
    'damageMeter.seconds': 'seg.',
    'damageMeter.loot': 'Butim',
    'damageMeter.noLoot': 'Nenhum butim coletado.',
    'damageMeter.lootSearchPlaceholder': 'Pesquisar um item...',
    'damageMeter.lootSearchClear': 'Limpar a pesquisa',
    'damageMeter.trackHint': 'Clique com o botão direito para seguir',
    'damageMeter.classHint': 'Clique com o botão direito para mudar a classe/sexo',
    'damageMeter.sortName': 'Nome',
    'damageMeter.sortQuantity': 'Quantidade',
    'damageMeter.sortRarity': 'Raridade',
    'damageMeter.koTitle': 'KO',
    'damageMeter.fledTitle': 'Fugiu',
    'damageMeter.classOf': '{{#if name}}Classe de {{name}}{{else}}Classes{{/if}}',
    'damageMeter.reassignHint': 'Clique com o botão direito para reatribuir',
    'damageMeter.reassignTitle': 'Reatribuir {{spell}}',
    'damageMeter.reassignEmpty': 'Nenhuma outra entidade disponível.',
    'damageMeter.viewCumulative': 'Acumulado',
    'damageMeter.viewTurn': 'Turno',
    'damageMeter.turnLabel': 'Turno {{n}}',
    'damageMeter.prevTurn': 'Turno anterior',
    'damageMeter.nextTurn': 'Próximo turno',
    'items.interactTitle': 'Interagir',
    'items.interactTooltip': 'Clique com o botão direito para interagir',
    'items.correctableTooltip': 'Clique para corrigir',
    'items.doubtfulLootTooltip':
      'Origem não confirmada: este item não faz parte do butim conhecido dos monstros deste combate.',
    'items.follow': 'Seguir',
    'items.alreadyWatched': 'Já seguido',
    'items.modifyQuantity': 'Modificar',
    'items.quantityDecrease': 'Diminuir a quantidade',
    'items.quantityIncrease': 'Aumentar a quantidade',
    'items.unknown': 'Item desconhecido',
    'classPicker.showIcons': 'Ícones pequenos',
    'classPicker.showPortraits': 'Retratos grandes',
    'classPicker.showMale': 'Mostrar ícones masculinos',
    'classPicker.showFemale': 'Mostrar ícones femininos',
    'damageMeter.items': 'item(s)',
    'damageMeter.experience': 'Experiência',

    'tracker.header': 'Rastreamento',
    'tracker.searchPlaceholder': 'Nome do inimigo ou do recurso a rastrear...',
    'tracker.add': 'Adicionar',
    'tracker.empty': 'Adicione um inimigo ou um recurso a rastrear.',
    'tracker.remove': 'Remover',
    'tracker.reset': 'Reiniciar para zero',
    'tracker.bulkDeleteStart': 'Exclusão múltipla',
    'tracker.bulkDeleteExit': 'Sair da seleção',
    'tracker.bulkDeleteConfirm': 'Excluir ({{count}})',
    'tracker.bulkDeleteAllConfirm': 'Excluir tudo',
    'tracker.bulkDeleteCheckboxTooltip': 'Selecionar',
    'tracker.countUpMode': 'Incremental',
    'tracker.countDownMode': 'Contagem regressiva',
    'tracker.countdownTargetHint': 'Valor inicial da contagem regressiva',
    'tracker.countdownTargetDecrease': 'Diminuir o objetivo',
    'tracker.countdownTargetIncrease': 'Aumentar o objetivo',
    'tracker.countdownProgressTooltip': '{{mode}} · {{percent}}%',
    'tracker.countdownTargetLocked': 'Meta fixada na criação',
    'tracker.countdownAlertTitle': 'Contador zerado!',
    'tracker.goalMode': 'Meta',
    'tracker.goalTargetHint': 'Quantidade a atingir para a meta',
    'tracker.goalAlertTitle': 'Meta atingida!',
    'tracker.monsters': 'Monstros',
    'tracker.items': 'Itens',
    'tracker.confirmDelete': 'Remover?',
    'tracker.confirmYes': 'Sim',
    'tracker.confirmNo': 'Não',
    'tracker.closeSearch': 'Fechar',
    'tracker.recipeTooltip': 'Acompanhar os itens da receita',
    'tracker.recipeModalTitle': 'Acompanhar os itens da receita',
    'tracker.recipeQuantityLabel': 'Quantidade',
    'tracker.recipeConfirm': 'Confirmar',
    'tracker.recipeNestTooltip': 'Acompanhar os ingredientes deste item em vez do item em si',
    'itemCategory.equipment': 'Equipamento',
    'itemCategory.resources': 'Recursos',
    'itemCategory.sublimations': 'Sublimações',
    'itemCategory.harvests': 'Colheitas',
    'itemCategory.havenBag': 'Refúgio',
    'itemCategory.cosmetics': 'Cosméticos',
    'itemCategory.craft': 'Craft',
    'itemCategory.misc': 'Diversos',
    'itemCategory.monsters': 'Monstros',
    'wakfuAutocomplete.allCategories': 'Tudo',
    'wakfuAutocomplete.noResultInCategory': 'Nenhum resultado nesta categoria',

    'history.header': 'Histórico',
    'history.tabCombats': 'Combates',
    'history.splitCombatsHeader': 'Combates',
    'history.collapseHint': 'Recolher',
    'history.expandHint': 'Expandir',
    'history.search.placeholder': 'Pesquisar um inimigo, um aliado, um item...',
    'history.search.clear': 'Limpar a pesquisa',
    'history.search.empty': 'Nenhum combate corresponde a esta pesquisa.',
    'history.group.day': 'Dia',
    'history.group.origin': 'Origem',
    'history.group.type': 'Masmorras e famílias',
    'history.group.session': 'Sessão atual',
    'history.group.account': 'Histórico da conta',
    'history.group.otherType': 'Outros combates',
    'history.group.fightCount': '{{count}} combate',
    'history.group.fightCountPlural': '{{count}} combates',
    'history.group.dungeonCount': '{{count}} masmorra',
    'history.group.dungeonCountPlural': '{{count}} masmorras',
    'history.group.collapseAll': 'Recolher tudo',
    'history.group.expandAll': 'Expandir tudo',
    'history.source.error': 'Histórico da conta indisponível',
    'history.source.loadMore': 'Carregar mais',
    'history.source.loadRange': 'Escolher o alcance do carregamento',
    'history.source.loadWeek': '1 semana',
    'history.source.loadMonth': '1 mês',
    'history.source.loadYear': '1 ano',

    'purchases.header': 'Compras',
    'purchases.searchPlaceholder': 'Pesquisar um item ou uma data...',
    'purchases.empty': 'Nenhuma compra registrada.',
    'purchases.sortNewestFirst': 'Mais recente primeiro',
    'purchases.sortOldestFirst': 'Mais antigo primeiro',
    'purchases.hdvSource': 'Leilão',
    'purchases.reassignLines': 'Linhas a reatribuir',
    'purchases.reassignNoSelection': 'Selecione pelo menos uma linha',

    'trades.header': 'Trocas',
    'trades.searchPlaceholder': 'Pesquisar um item, uma data ou um personagem...',
    'trades.empty': 'Nenhuma troca registrada.',
    'pacts.header': 'Pacto',
    'pacts.searchPlaceholder': 'Pesquisar um item ou uma data...',
    'pacts.empty': 'Nenhuma extração de pacto registrada.',
    'pacts.emptyLoot': 'Nenhum item de pacto por enquanto.',
    'trades.acquired': 'Adquiridos',
    'trades.given': 'Cedidos',
    'trades.kamas': 'Kamas',

    'profile.button': 'Perfil',
    'profile.title': 'Meu perfil',
    'profile.back': 'Voltar',
    'profile.exportData': 'Exportar meus dados',
    'profile.importData': 'Importar dados',
    'bugReport.open': 'Relatar um bug',
    'bugReport.title': 'Relatar um bug',
    'bugReport.intro':
      'Para nos ajudar a corrigir um bug, envie-nos o seu arquivo wakfu.log anonimizado. Ele contém tudo o que é preciso para reproduzir o problema, sem os seus dados pessoais.',
    'bugReport.step1':
      'Escolha o seu arquivo wakfu.log abaixo: uma cópia anonimizada, «{{fileName}}», é baixada automaticamente.',
    'bugReport.step2':
      'Anexe-a a um e-mail descrevendo o problema (o que você fazia, o que esperava, o horário aproximado) e envie para',
    'bugReport.removedTitle': 'O que é removido ou substituído:',
    'bugReport.removedPrivate': 'as mensagens privadas, removidas por completo;',
    'bugReport.removedNames':
      'os nomes de jogador, identificadores de personagem e contas Ankama, substituídos por «Anonyme-…»;',
    'bugReport.removedChat':
      'o conteúdo das mensagens de chat público, substituído por texto neutro;',
    'bugReport.removedTechnical':
      'o token de conexão, o nome de usuário do seu computador, o seu endereço IP local e os endereços de e-mail.',
    'bugReport.localOnly':
      'A anonimização é feita inteiramente no seu navegador: o seu arquivo não é enviado a lugar nenhum.',
    'bugReport.pickFile': 'Escolher wakfu.log e anonimizar',
    'bugReport.done':
      '«{{fileName}}» baixado: {{players}} jogador(es) anonimizado(s), {{privateMessages}} mensagem(ns) privada(s) removida(s).',
    'bugReport.failed':
      'Não foi possível ler este arquivo. Verifique se é o wakfu.log e tente novamente.',
    'profile.importError': 'Arquivo inválido: isto não é uma exportação do Wakfu Companion.',
    'profile.noPseudo': 'Nenhum apelido definido',
    'profile.editPseudo': 'Editar apelido',
    'profile.pseudoPlaceholder': 'Seu apelido...',
    'profile.avatarLabel': 'Avatar',
    'profile.avatarDesc': 'Personalize seu apelido e o avatar exibido no aplicativo.',
    'profile.avatarGalleryMmo': 'Galeria MMO',
    'profile.avatarGalleryBarbottine': 'Fan-Art - Barbottine',
    'profile.avatarGalleryHoopyon': 'Fan-Art - Hoopyon',
    'profile.avatarGalleryPapetona': 'Fan-Art - Papetona',
    'profile.avatarFanartCredit':
      'Todos os avatares estão disponíveis para personalizar as contas Ankama, obrigado a eles!',
    'profile.avatarFanartLinkLabel': 'Ver todos os avatares na minha conta Ankama',
    'profile.dashboardLayout.title': 'Disposição do painel',
    'profile.dashboardLayout.desc':
      'Escolha a posição do menu, dos objetivos, do chat, dos combates, das compras, das trocas, ou como agrupá-los em um único cartão de histórico.',
    'profile.dashboardLayout.reset': 'Redefinir',
    'profile.dashboardLayout.defaultBadge': 'Ajuste padrão',
    'profile.dashboardLayout.summaryMenu': 'Menu: {{value}}',
    'profile.dashboardLayout.summaryKpi': 'Objetivos: {{value}}',
    'profile.dashboardLayout.summaryBodyEqualOne': 'Divisão igual (1 vista)',
    'profile.dashboardLayout.summaryBodyEqualMany': 'Divisão igual ({{count}} vistas)',
    'profile.dashboardLayout.summaryBodyFocus': 'Destaque — {{target}}',
    'profile.dashboardLayout.summaryBodyFocusFallback':
      '(recuo automático até {{target}} ficar disponível)',
    'profile.dashboardLayout.summaryBodyEmpty': 'nenhuma vista visível',
    'profile.dashboardLayout.menuTitle': 'Posição do menu',
    'profile.dashboardLayout.menuDesc':
      'O trilho de navegação percorre uma borda da tela, ou se recolhe sob o cabeçalho.',
    'profile.dashboardLayout.menu.left.name': 'Esquerda',
    'profile.dashboardLayout.menu.left.desc': 'Trilho vertical ao longo da borda esquerda.',
    'profile.dashboardLayout.menu.right.name': 'Direita',
    'profile.dashboardLayout.menu.right.desc': 'Trilho vertical ao longo da borda direita.',
    'profile.dashboardLayout.menu.topLeft.name': 'Topo · alinhado à esquerda',
    'profile.dashboardLayout.menu.topLeft.desc':
      'Barra horizontal sob o cabeçalho, ícones à esquerda.',
    'profile.dashboardLayout.menu.topRight.name': 'Topo · alinhado à direita',
    'profile.dashboardLayout.menu.topRight.desc':
      'Barra horizontal sob o cabeçalho, ícones à direita.',
    'profile.dashboardLayout.kpiTitle': 'Posição dos objetivos',
    'profile.dashboardLayout.kpiDesc':
      'Os objetivos são a lista que você mesmo monta (monstros, itens a vigiar) — nunca um painel separado.',
    'profile.dashboardLayout.kpi.top.name': 'Linha, no topo',
    'profile.dashboardLayout.kpi.top.desc': 'Barra horizontal acima dos painéis.',
    'profile.dashboardLayout.kpi.bottom.name': 'Linha, embaixo',
    'profile.dashboardLayout.kpi.bottom.desc': 'Barra horizontal abaixo dos painéis.',
    'profile.dashboardLayout.kpi.left.name': 'Coluna, à esquerda',
    'profile.dashboardLayout.kpi.left.desc': 'Lista vertical, prática com muitos objetivos.',
    'profile.dashboardLayout.kpi.right.name': 'Coluna, à direita',
    'profile.dashboardLayout.kpi.right.desc': 'A mesma lista vertical, ao longo da borda direita.',
    'profile.dashboardLayout.historyTitle': 'Agrupamento do histórico',
    'profile.dashboardLayout.historyDesc':
      'Por padrão, Compras, Trocas e Pacto ficam agrupados em «Histórico» e Combates tem seu próprio cartão. Marque pelo menos dois para formar um bloco Histórico.',
    'profile.dashboardLayout.historyOn': 'Agrupada em «Histórico».',
    'profile.dashboardLayout.historyOff': 'Seu próprio cartão.',
    'profile.dashboardLayout.historyGroupNeedsTwo': 'Marque pelo menos 2 para agrupá-las.',
    'profile.dashboardLayout.historySplitSummaryOne': '→ 1 cartão de histórico: {{names}}',
    'profile.dashboardLayout.historySplitSummaryMany':
      '→ {{count}} cartões de histórico: {{names}}',
    'profile.dashboardLayout.orderTitle': 'Ordem dos blocos',
    'profile.dashboardLayout.orderDesc':
      'Arraste um cartão sobre outro para trocar de lugar, ou use as setas que aparecem ao passar o cursor. No modo destaque, só os cartões secundários (empilhados ao lado) podem trocar de ordem entre si — o cartão em destaque se escolhe logo acima.',
    'profile.dashboardLayout.orderHint':
      'Esta prévia mostra todos os cartões ativos, mesmo os que estão recolhidos agora no painel real.',
    'profile.dashboardLayout.bodyTitle': 'Composição do corpo',
    'profile.dashboardLayout.bodyDesc': 'O que resta depois de posicionar o menu e os objetivos.',
    'profile.dashboardLayout.body.equal.name': 'Divisão igual',
    'profile.dashboardLayout.body.equal.desc':
      'Todos os cartões visíveis no mesmo formato, nunca mais de 2 colunas.',
    'profile.dashboardLayout.body.focus.name': 'Destacar',
    'profile.dashboardLayout.body.focus.desc':
      'Um cartão ocupa a maior parte do espaço, os demais dividem o resto igualmente.',
    'profile.dashboardLayout.focusTargetLabel': 'Vista a destacar',
    'profile.dashboardLayout.focusTargetHint':
      'Se a vista escolhida não estiver visível, a divisão igual se aplica até ela voltar a estar.',
    'profile.dashboardLayout.focusSideLabel': 'Lado das outras seções',
    'profile.dashboardLayout.focusSide.left': 'Seções à esquerda',
    'profile.dashboardLayout.focusSide.right': 'Seções à direita',
    'profile.dashboardLayout.slot.menu': 'Menu',
    'profile.dashboardLayout.slot.kpi': 'Objetivos',
    'profile.dashboardLayout.slot.histCombats': 'Combates',
    'profile.dashboardLayout.slot.purchases': 'Compras',
    'profile.dashboardLayout.slot.trades': 'Trocas',
    'profile.dashboardLayout.slot.pacts': 'Pacto',
    'profile.dashboardLayout.slot.chat': 'Chat',
    'profile.dashboardLayout.slot.recap': 'Resumo da sessão',
    'profile.dashboardLayout.slot.histGroupFull': 'Histórico',
    'profile.dashboardLayout.slot.histGroupLegend': 'Histórico (agrupado)',
    'profile.dashboardLayout.slot.histGroupPartial': 'Histórico ({{parts}})',
    'profile.themeLabel': 'Tema',
    'profile.themeHint':
      'Escolha a aparência do aplicativo: escuro, ou uma das 4 variantes claras.',
    'profile.themeDark': 'Escuro',
    'profile.themeA': 'Ardósia',
    'profile.themeB': 'Pergaminho',
    'profile.themeC': 'Nórdico',
    'profile.themeD': 'Alto contraste',
    'profile.colorblindLabel': 'Modo daltônico',
    'profile.colorblindOff': 'Desat.',
    'profile.colorblindRedGreen': 'Protanopia e Deuteranopia',
    'profile.colorblindRedGreenShort': 'Prot./Deut.',
    'profile.colorblindTritanopia': 'Tritanopia',
    'profile.colorblindTritanopiaShort': 'Trit.',
    'profile.colorblindHint':
      'Corrige as cores sensíveis (vitória/derrota, dano elemental) conforme o tipo de daltonismo escolhido.',
    'profile.colorblindSwatchEarth': 'Terra',
    'profile.colorblindSwatchWater': 'Água',
    'profile.colorblindSwatchLight': 'Luz',
    'profile.colorblindSwatchCommon': 'Raridade comum',
    'profile.colorblindSwatchRare': 'Raridade rara',
    'profile.colorblindSwatchMythical': 'Raridade mítica',
    'profile.colorblindSwatchLegendary': 'Raridade lendária',
    'profile.colorblindSwatchRelic': 'Raridade relíquia',
    'profile.colorblindSwatchMemory': 'Raridade lembrança',
    'profile.colorblindSwatchEpic': 'Raridade épica',
    'profile.tabAvatar': 'Avatar',
    'profile.tabColorblind': 'Daltonismo',
    'profile.tabAlerts': 'Alertas',
    'profile.tabCharacters': 'Personagens',
    'profile.tabConnection': 'Iniciar sessão',
    'profile.tabListTooltip': 'Todos os separadores',
    'profile.railIdentity': 'Identidade',
    'profile.railCustomization': 'Personalização',
    'profile.railAccessibility': 'Acessibilidade',
    'profile.railSoundAlerts': 'Alertas sonoros',
    'profile.railCollapse': 'Recolher',
    'profile.railExpand': 'Expandir',
    'profile.soundItemsLabel': 'Alerta',
    'profile.alertsDesc':
      'Itens que disparam um alerta sonoro e um aviso na tela ao serem coletados.',
    'profile.testSound': 'Testar o som do alerta',
    'profile.soundItemPlaceholder': 'Adicionar um item para monitorar…',
    'profile.followedItemsLabel': 'Itens monitorados',
    'profile.soundOn': 'Som ativado',
    'profile.soundOff': 'Som desativado (mensagem mantida)',
    'profile.lootAlertTitle': 'Item obtido!',
    'profile.closeToast': 'Fechar',
    'profile.lootAlertSoundBlocked':
      'Som bloqueado pelo navegador: clique na página para ativá-lo.',
    'profile.alertTimingLabel': 'Fechamento do aviso',
    'profile.secondsUnit': 'seg.',
    'profile.autoCloseLabel': 'Auto',
    'profile.manualCloseLabel': 'Manual',
    'profile.manualCloseTooltip': 'O aviso só vai fechar ao pressionar o botão ×.',
    'profile.autoCloseTooltipSingular':
      'O aviso vai fechar automaticamente após {{seconds}} segundo.',
    'profile.autoCloseTooltipPlural':
      'O aviso vai fechar automaticamente após {{seconds}} segundos.',
    'profile.rosterLabel': 'Personagens',
    'profile.rosterDesc':
      'Declare seus personagens para distingui-los dos inimigos no acompanhamento e calcular seus ganhos por conta.',
    'profile.rosterEmptyState':
      'Nenhum personagem nesta conta ainda — adicione um acima para vê-lo no acompanhamento.',
    'profile.gameServerNone': 'Nenhum',
    'profile.rosterAddAccount': 'Adicionar uma conta',
    'profile.rosterEmpty': 'Nenhuma conta declarada.',
    'profile.rosterAccountPlaceholder': 'Nome da conta...',
    'profile.rosterRemoveAccount': 'Remover esta conta',
    'profile.rosterRenameAccount': 'Renomear esta conta',
    'profile.rosterAccountNameLabel': 'Nome de conta',
    'profile.rosterAccountServerLabel': 'Servidor',
    'profile.rosterAddCharacter': 'Adicionar um personagem',
    'profile.rosterCharacterNamePlaceholder': 'Nome do personagem...',
    'profile.rosterPickClass': 'Escolher a classe',
    'profile.rosterDefaultAccountLabel': 'Principal',
    'profile.rosterUnnamedAccount': 'Conta {{index}}',
    'profile.rosterRenameCharacter': 'Renomear este personagem',
    'profile.rosterRemoveCharacter': 'Remover este personagem',
    'profile.confirmRemoveAccount': 'Remover esta conta?',
    'profile.confirmDeleteCharacter': 'Remover este personagem?',
    'profile.rosterViewList': 'Vista em lista',
    'profile.rosterViewGrid': 'Vista em grade',
    'profile.rosterCharacterCountOne': '{{n}} Personagem',
    'profile.rosterCharacterCountMany': '{{n}} Personagens',

    'chat.header': 'Chat',
    'chat.collapseHint': 'Recolher',
    'chat.expandHint': 'Expandir',
    'chat.filtersToggle': 'Filtros',
    'chat.filterPlaceholder': 'Filtrar mensagens...',
    'chat.filterChannelGlobal': 'Global',
    'chat.empty': 'Ainda sem mensagens.',
    'chat.scrollToBottom': 'Ir para o fim',
    'chat.channel.proximite': 'Proximidade',
    'chat.channel.groupe': 'Grupo',
    'chat.channel.guilde': 'Guilda',
    'chat.channel.recrutement': 'Recrutamento',
    'chat.channel.commerce': 'Comércio',
    'chat.channel.communaute': 'Comunidade',

    'sessionRecap.title': 'Resumo da Sessão',
    'sessionRecap.titleGeneric': 'Resumo',
    'sessionRecap.duration': 'Duração',
    'sessionRecap.kamas': 'Kamas',
    'sessionRecap.earned': 'Ganho',
    'sessionRecap.spent': 'Gasto',
    'sessionRecap.xpByCharacter': 'Experiência',
    'sessionRecap.noXp': 'Nenhum XP registrado por enquanto.',
    'sessionRecap.combats': 'Combates',
    'sessionRecap.wins': 'Vitória',
    'sessionRecap.losses': 'Derrota',
    'sessionRecap.challenges': 'Desafios',
    'sessionRecap.challengePassed': 'Concluído',
    'sessionRecap.challengeFailed': 'Falhou',
    'sessionRecap.showMore': 'Mostrar mais',
    'sessionRecap.showLess': 'Mostrar menos',
    'sessionRecap.lootSearchPlaceholder': 'Pesquisar um item…',
    'sessionRecap.period.session': 'Sessão',
    'sessionRecap.period.day': 'Dia',
    'sessionRecap.period.month': 'Mês',
    'sessionRecap.period.year': 'Ano',
    'sessionRecap.period.loading': 'Carregando…',
    'sessionRecap.period.error': 'Não foi possível carregar essas estatísticas.',
    'sessionRecap.period.kamasFromCombat': 'Combates',
    'sessionRecap.period.kamasFromHdvSales': 'Leilão',
    'sessionRecap.period.kamasSpentOnPurchases': 'Compras',
    'sessionRecap.period.kamasTradesAcquired': 'Trocas recebidas',
    'sessionRecap.period.kamasTradesGiven': 'Trocas dadas',
    'sessionRecap.period.prev': 'Período anterior',
    'sessionRecap.period.next': 'Próximo período',
    'sessionRecap.period.noDungeon': 'Sem masmorra',
    'sessionRecap.period.noDungeons': 'Nenhuma luta neste período.',
    'sessionRecap.period.noFamily': 'Família desconhecida',
    'sessionRecap.period.otherFamily': 'Outros',
    'sessionRecap.period.familiesSection': 'Famílias',
    'sessionRecap.period.pickDate': 'Escolher uma data',
    'sessionRecap.period.dungeonType.twoRooms': 'Masmorra de 2 salas',
    'sessionRecap.period.dungeonType.threeRooms': 'Masmorra de 3 salas',
    'sessionRecap.period.dungeonType.fourRooms': 'Masmorra de 4 salas',
    'sessionRecap.period.dungeonType.threePlayers': 'Masmorra de 3 jogadores',
    'sessionRecap.period.dungeonType.ultimateBoss': 'Chefe supremo',
    'sessionRecap.period.dungeonType.breach': 'Brecha',
    'sessionRecap.period.dungeonType.ultimateBreach': 'Brecha suprema',
    'sessionRecap.period.dungeonType.arcade': 'Masmorra arcade',
    'sessionRecap.period.dungeonTiles': 'Masmorras',
    'sessionRecap.detail.cumulative': 'Cumulativo',
    'sessionRecap.detail.byGroup': 'Masmorra e Família',
    'sessionRecap.detail.byType': 'Tipo',

    'help.tooltip': 'Como funciona?',
    'help.combat.title': 'Combate em curso',
    'help.combat.body':
      'O combate em curso aparece no topo do cartão Combates, lido em tempo real no wakfu.log. Vários combatentes com o mesmo nome (ex. inimigos idênticos) são numerados #1, #2… para continuarem distintos.\n\nCom combates simultâneos (várias contas), as abas "Combate 1, Combate 2…" permitem escolher qual exibir.\n\nO seletor Acumulado/Turno alterna entre o total do combate e o detalhe de um turno específico, navegável com ‹ › ou as setas do teclado. O seletor Dano/Armadura/Cura muda a estatística exibida. A barra colorida sob cada nome representa sua parte do total.\n\nClicar em um nome expande o detalhe por feitiço e elemento.\n\nArrastar e soltar um nome de uma lista para a outra corrige um aliado ou inimigo mal classificado.\n\nClique direito em um aliado: mudar a classe/sexo exibido.\nClique direito em um inimigo: adicioná-lo ao acompanhamento.\nClique direito em uma linha de feitiço (estatística Dano): reatribuir esse ataque e seu dano a outro combatente, quando a atribuição automática errou.\n\nUm clique no cabeçalho "Combate em curso" o recolhe; seu selo indica o número de combates ativos.',
    'help.tracker.title': 'Acompanhamento',
    'help.tracker.body':
      'Mantém um contador para cada item ou inimigo adicionado, que avança automaticamente a cada coleta ou vitória. O carregamento inicial do arquivo não conta: só as novas linhas fazem os contadores avançar.\n\nO botão + abre uma busca (itens E inimigos); no celular, ela fica sempre visível.\n\nO seletor de modo escolhe entre incremental (começa em 0, sobe sem limite), contagem regressiva (começa na meta, desce até 0 e então dispara um alerta) e meta (começa em 0, sobe até a meta e então dispara um alerta). As fichas de 10 a 1000 se somam à meta (Alt+clique para subtrair). A meta é fixada na criação.\n\nO ícone de receita (itens com uma receita de profissão conhecida) cria em um clique uma contagem regressiva para cada ingrediente, multiplicada pela quantidade desejada — incluindo ingredientes que também têm receita, aninháveis em cascata. Um ingrediente já acompanhado tem sua meta somada.\n\nNo computador, clicar em um bloco o expande (nome completo, valor atual editável à mão, botão de zerar) e arrastar e soltar reordena o acompanhamento.\n\nA partir de 3 entradas, o botão − ativa a seleção múltipla. Sem seleção, "Excluir tudo" esvazia o acompanhamento sem pedir confirmação.',
    'help.fightHistory.title': 'Histórico > Combates',
    'help.fightHistory.body':
      'Guarda na memória os 30 últimos combates da sessão: resultado (vitória, derrota ou interrompido), número de turnos, duração, dano por personagem/inimigo, butim e XP. Conectado a uma conta, o histórico completo também é salvo sem limite e pode ser carregado mais para trás com o botão "Carregar mais" (a seta ao lado escolhe o alcance: 1 semana, 1 mês ou 1 ano); como convidado, só esses 30 últimos combates continuam disponíveis.\n\nO campo de busca filtra os combates por inimigo, aliado ou item de butim.\n\nOs combates se agrupam de três formas (botões acima da lista): Dia, Origem (sessão em curso separada do histórico da conta, só conectado) e Masmorras e famílias (por masmorra/brecha, ou por família de monstro). O botão ao lado recolhe ou expande todos os grupos.\n\nOs combates de uma mesma masmorra (salas sucessivas e tentativa(s) de chefe) são reunidos automaticamente em uma única entrada recolhida, para não perder o chefe no meio das salas — o número de combates e a duração total substituem o detalhe individual enquanto ela ficar recolhida. Quando a pedra dessa masmorra está no butim do combate de chefe, um selo aparece na sua ilustração.\n\nA ilustração do combate prioriza um chefe de masmorra, depois um arquimonstro, um dominante ou, na falta, o monstro que causou mais dano.\n\nUm combate expandido oferece os mesmos seletores Acumulado/Turno e Dano/Armadura/Cura do combate em curso. Seu butim (só vitórias) se ordena por nome, quantidade ou raridade.\n\nClique direito em um item do butim (ou clique na sua chave): corrigir sua identidade quando vários itens têm esse nome.\nClique direito em um aliado: mudar a classe/sexo exibido.\nClique direito em uma linha de feitiço do detalhe de um combatente: reatribuir esse ataque a outro combatente.',
    'help.purchases.title': 'Histórico > Compras',
    'help.purchases.body':
      'Detecta automaticamente uma compra (comerciante ou Leilão) quando uma perda de kamas é imediatamente seguida da coleta de um item. Um recebimento de kamas do Leilão (um ganho de kamas fora de combate e fora de uma troca) também é registrado aqui, na fonte «Leilão», sem item nem quantidade.\n\nAgrupadas por dia, ordenáveis da mais recente à mais antiga (ou o inverso) e filtráveis por uma busca (nome do item ou data). Conectado a uma conta, o histórico completo é salvo sem limite e pode ser carregado dia a dia com o botão "Carregar mais" (a seta ao lado escolhe o alcance: 1 semana, 1 mês ou 1 ano); como convidado, apenas as compras da sessão atual ficam visíveis.\n\nClique com o botão direito em um item: adicioná-lo ao acompanhamento em um clique ("+ Acompanhar") e, quando vários itens têm esse nome, corrigir sua identidade.',
    'help.trades.title': 'Histórico > Trocas',
    'help.trades.body':
      'Registra as trocas da janela de negociação com OUTRO jogador: itens e kamas dados/recebidos.\n\nTrocas entre dois personagens do seu próprio roster (declarados em Perfil > Personagens) NÃO são registradas: não são trocas reais com outro jogador.\n\nAgrupadas por dia, ordenáveis da mais recente à mais antiga (ou o inverso) e filtráveis por uma busca (personagem, item ou data). Conectado a uma conta, o histórico completo é salvo sem limite e pode ser carregado além disso com o botão "Carregar mais" (a seta ao lado escolhe o alcance: 1 semana, 1 mês ou 1 ano); como convidado, apenas as trocas da sessão atual ficam visíveis.\n\nClique com o botão direito em um item dado ou recebido: corrigir sua identidade quando vários itens têm esse nome.',
    'help.pacts.title': 'Histórico > Pacto',
    'help.pacts.body':
      'A feature "Pacto" do jogo desvia o butim dos seus combates para uma dimensão separada: seus combates deixam então de mostrar qualquer butim próprio, os itens acumulados só voltam a ficar visíveis no momento de uma extração manual no jogo.\n\nSem conta, este cartão só aparece depois de uma primeira extração detectada no arquivo de log; com uma conta, ele fica sempre visível. Cada extração mantém sua própria linha, com data e hora, com a lista completa dos itens coletados naquele momento — nunca fundida com outra extração.\n\nAgrupadas por dia, ordenáveis da mais recente à mais antiga (ou o inverso) e filtráveis por uma busca (nome do item ou data). Conectado a uma conta, o histórico completo é salvo sem limite e pode ser carregado além disso com o botão "Carregar mais" (a seta ao lado escolhe o alcance: 1 semana, 1 mês ou 1 ano); como convidado, apenas as extrações da sessão atual ficam visíveis.\n\nClique com o botão direito em um item extraído: corrigir sua identidade quando vários itens têm esse nome.',
    'help.chat.title': 'Chat',
    'help.chat.body':
      'Exibe as mensagens do chat lidas no wakfu.log, classificadas por canal (Proximidade, Grupo, Guilda, Recrutamento, Comércio, Comunidade).\n\nOs botões de canal permitem exibir só alguns canais.\n\nBuscas personalizadas (texto + canal, ou Global para todos os canais) podem ser adicionadas: elas olham a mensagem E o nome do autor. Uma mensagem correspondente é destacada e dispara um alerta sonoro — as buscas não ocultam nenhuma mensagem, só a sinalizam.\n\nQuando o chat está recolhido no menu, um contador ali indica o número de mensagens que correspondem às suas buscas.\n\nA rolagem automática para assim que você sobe manualmente; o botão "↓" volta para baixo.',
    'help.profileAlerts.title': 'Perfil > Alertas',
    'help.profileAlerts.body':
      'Escolha os itens que disparam um alerta (som + mensagem + confete) ao serem coletados. A busca "+" permite adicionar outros além dos 10 itens padrão, que depois podem ser removidos um a um (cruz no bloco) — ao contrário dos itens padrão, que nunca podem ser excluídos.\n\nO ícone de alto-falante de cada bloco ativa ou desativa o som desse item: sem som, a mensagem e o confete continuam aparecendo. O botão de teste toca o som para verificar a configuração sem esperar uma coleta real.\n\nA mensagem fecha automaticamente após o tempo definido aqui (modo Auto), ou fica até ser fechada manualmente (modo Manual).',
    'help.profileTheme.title': 'Perfil > Acessibilidade > Tema',
    'help.profileTheme.body':
      'Escolha a aparência do aplicativo: o tema escuro original, ou uma das 4 variantes claras (Ardósia, Pergaminho, Nórdico, Alto contraste), cada uma calibrada para continuar legível em fundo claro.\n\nEssa escolha é independente do modo daltônico logo abaixo, mas os dois se combinam: as cores adaptadas ao daltonismo se aplicam sobre o tema ativo, escuro ou claro.',
    'help.profileColorblind.title': 'Perfil > Acessibilidade > Daltonismo',
    'help.profileColorblind.body':
      'Adapta as cores mais sensíveis do aplicativo (vitória/derrota, dano elemental, raridade de item, canais de chat) ao tipo de daltonismo escolhido, para que continuem distinguíveis.\n\nProtanopia e deuteranopia são agrupadas em uma única opção: ambas causam a mesma confusão vermelho-verde, logo a mesma correção se aplica.\n\nA pré-visualização antes/depois abaixo do seletor mostra exatamente quais cores mudam com o perfil escolhido.',
    'help.profileCharacters.title': 'Perfil > Personagens',
    'help.profileCharacters.body':
      'Declare aqui os personagens das suas contas: isso permite que o aplicativo te reconheça nos logs e distinga corretamente suas trocas internas (entre seus próprios personagens, nunca registradas) das trocas com outros jogadores.\n\nVárias contas podem ser adicionadas (multiconta), cada uma renomeável; o botão "Adicionar personagem" abre um formulário (nome, classe, sexo) para declarar cada personagem, e depois arraste e solte para reordenar os personagens de uma conta.\n\nCada conta pode receber um servidor de jogo: usado para associar o histórico e o selo de servidor do cabeçalho ao mundo correto quando você joga em vários servidores.',
    'help.profileConnection.title': 'Perfil > Iniciar sessão',
    'help.profileConnection.body':
      'Inicie sessão com Discord ou Google para recuperar as suas definições, personagens e acompanhamento em todos os seus dispositivos.\n\nIniciar sessão é opcional: sem conta a aplicação funciona exatamente da mesma forma e todos os seus dados ficam neste navegador.\n\nNão gerimos qualquer palavra-passe. Apenas o seu e-mail verificado é guardado, para reconhecer a sua conta. O conteúdo do chat do jogo nunca é enviado.\n\nNo seu primeiro início de sessão, se já existirem dados localmente e/ou na conta, é você quem decide o que fazer com eles: nada é fundido automaticamente.\n\nUma conta usa um único fornecedor: inicie sessão sempre com aquele que usou para criá-la (Discord ou Google).\n\nDepois de conectado, este mesmo separador permite gerir os seus dispositivos conectados (revogação), forçar uma sincronização imediata, exportar todos os seus dados ou eliminar a sua conta.\n\nCom ou sem conta, os botões ↓ Exportar e ↑ Importar no topo do perfil guardam e restauram as suas definições num ficheiro JSON.',

    'onboarding.helpButton': 'Tutorial',
    'onboarding.prev': 'Anterior',
    'onboarding.next': 'Seguinte',
    'onboarding.finish': 'Começar a jogar',
    'onboarding.help.replay': 'Rever todo o tutorial',
    'onboarding.help.replayDesc': 'Desde o início, {{count}} etapas',
    'onboarding.help.jumpTo': 'Ir diretamente para…',
    'onboarding.welcome.title': 'Bem-vindo ao Wakfu Companion',
    'onboarding.welcome.desc':
      'Seu companheiro de jogo lê o log do Wakfu ao vivo: dano, butim, kamas, chat, alertas. Seis capítulos para conhecer tudo, na ordem ou à la carte.',
    'onboarding.chat.title': 'O chat do jogo, filtrado para você',
    'onboarding.done.title': 'Tudo pronto!',

    'onboarding.toc': 'Sumário',
    'onboarding.skip': 'Ir para o resumo',
    'onboarding.intro': 'Introdução',
    'onboarding.outro': 'Conclusão',
    'onboarding.chapterNumber': 'Capítulo {{n}}',
    'onboarding.chapterStep': '{{count}} etapa',
    'onboarding.chapterSteps': '{{count}} etapas',
    'onboarding.track.label': 'Percurso',
    'onboarding.track.full': 'Completo',
    'onboarding.track.essential': 'Essencial',
    'onboarding.zoomHint': 'Clique para ampliar',
    'onboarding.chapter.start.label': 'Começar',
    'onboarding.chapter.start.desc': 'Arquivo de log, cabeçalho',
    'onboarding.chapter.tracker.label': 'Acompanhamento',
    'onboarding.chapter.tracker.desc': 'Contadores, modos, receitas',
    'onboarding.chapter.fight.label': 'Combates',
    'onboarding.chapter.fight.desc': 'Ao vivo, correções, histórico',
    'onboarding.chapter.history.label': 'Histórico e resumo',
    'onboarding.chapter.history.desc': 'Compras, trocas, pacto, balanço',
    'onboarding.chapter.chat.label': 'Chat e alertas',
    'onboarding.chapter.chat.desc': 'Canais, buscas, butim',
    'onboarding.chapter.custom.label': 'Personalizar',
    'onboarding.chapter.custom.desc': 'Perfil, disposição, temas, conta',
    'onboarding.welcome.eyebrow': 'Tutorial · {{count}} etapas',
    'onboarding.done.eyebrow': 'Vamos lá',
    'onboarding.done.intro': 'Dois reflexos para depois:',
    'onboarding.done.help1':
      '<b>O "?" de cada painel</b> explica em detalhe as suas regras e limites.',
    'onboarding.done.help2':
      '<b>O botão Tutorial do cabeçalho</b> repete este guia ou vai direto a um capítulo. No celular, ele fica no menu ☰.',
    'onboarding.done.outro':
      'Abra o Wakfu e entre em combate: seus números chegam sozinhos. Bom jogo!',
    'onboarding.setup.toc': 'Conectar o wakfu.log',
    'onboarding.setup.title': 'Conecte seu arquivo de log, uma única vez',
    'onboarding.setup.lede':
      'O aplicativo lê o wakfu.log continuamente, localmente no seu navegador. Nenhum dado do jogo sai para a Internet.',
    'onboarding.setup.l1':
      '<b>Solte o arquivo</b>Arraste o wakfu.log para a área ou clique para abri-lo. Só o wakfu.log é aceito: o wakfu_chat.log é recusado.',
    'onboarding.setup.l2': '<b>Dica</b>Uma captura do explorador mostra onde fica o arquivo.',
    'onboarding.setup.l3':
      '<b>Caminho padrão</b>%AppData%\\zaap\\gamesLogs\\wakfu\\logs\\ — cole-o na barra de endereço do explorador.',
    'onboarding.setup.l4':
      '<b>Por quê?</b>Explica por que só o Chrome, o Edge e o Opera conseguem acompanhar o arquivo ao vivo.',
    'onboarding.setup.l5':
      '<b>Sem arquivo</b>Entre com Discord ou Google: personagens e acompanhamento continuam disponíveis, sem leitura ao vivo.',
    'onboarding.setup.l6':
      '<b>Wakfu Overlay</b>Já usa? Ele lê o wakfu.log por você: continue sem arquivo.',
    'onboarding.setup.m1':
      '<b>Ao voltar</b> O navegador pede confirmação de novo. Basta um clique em "Reconectar".',
    'onboarding.setup.m2':
      '<b>Navegador incompatível</b> Firefox e Safari não conseguem acompanhar um arquivo ao vivo. Links para navegadores compatíveis são oferecidos.',
    'onboarding.setup.m3':
      '<b>No celular</b> Nenhum navegador lê o arquivo: use "Continuar sem arquivo de log" (5).',
    'onboarding.header.toc': 'O cabeçalho',
    'onboarding.header.title': 'O cabeçalho, seu painel de comando',
    'onboarding.header.lede':
      'Tudo o que diz respeito à sessão e às suas preferências gerais cabe em uma única linha.',
    'onboarding.header.r1': 'Lado esquerdo: a sessão',
    'onboarding.header.r2': 'Lado direito: suas preferências',
    'onboarding.header.n1':
      '<b>Servidor</b>: deduzido do último dos seus personagens visto no log. "Não definido" abre Perfil › Personagens.',
    'onboarding.header.n2':
      '<b>Trocar arquivo</b>: esquece o arquivo conectado e volta à tela de conexão.',
    'onboarding.header.n3':
      '<b>Reiniciar</b>: zera a sessão, incluindo os contadores de acompanhamento e suas correções manuais.',
    'onboarding.header.n4': '<b>Tutorial</b>: repetir este guia ou ir direto a um capítulo.',
    'onboarding.header.n5': '<b>Tema</b>: alterna entre escuro e claro.',
    'onboarding.header.n6': '<b>Idioma</b>: francês, inglês, espanhol ou português.',
    'onboarding.header.n7':
      '<b>Perfil</b>: seu avatar. O selo "NEW" indica uma seção do perfil ainda não visitada.',
    'onboarding.trackAdd.toc': 'Adicionar um acompanhamento',
    'onboarding.trackAdd.title': 'Acompanhe um item ou um monstro em dois cliques',
    'onboarding.trackAdd.lede':
      'O acompanhamento conta automaticamente suas coletas e vitórias a cada nova linha do log.',
    'onboarding.trackAdd.l1':
      '<b>Escolha o modo</b>Incremental, Contagem regressiva ou Meta. O modo escolhido passa a ser o padrão.',
    'onboarding.trackAdd.l2':
      '<b>Busque</b>Itens e monstros na mesma busca. Filtre por categoria, confirme com Enter.',
    'onboarding.trackAdd.l3':
      '<b>Meta rápida</b>Cada ficha 10 / 50 / 100 / 500 / 1000 se soma à meta. Alt+clique a subtrai.',
    'onboarding.trackAdd.l4': '<b>Meta exata</b>Digite qualquer valor de 1 a 9 999.',
    'onboarding.trackAdd.m1':
      '<b>Resultados</b> As entradas já acompanhadas aparecem em cinza. O ícone de pergaminho indica um item com receita.',
    'onboarding.trackModes.toc': 'Os três modos',
    'onboarding.trackModes.title': 'Três maneiras de contar',
    'onboarding.trackModes.lede':
      'Cada bloco mostra seu modo: um número sozinho, ou um contador "x / meta" com seu ícone.',
    'onboarding.trackModes.m1':
      '<b>Incremental</b> Começa em 0 e sobe sem limite. Ideal para medir uma sessão de farm.',
    'onboarding.trackModes.m2':
      '<b>Contagem regressiva</b> Começa na meta e desce até 0. Em 0: alerta "Contador esgotado!".',
    'onboarding.trackModes.m3':
      '<b>Meta</b> Começa em 0 e sobe até a meta. Atingida: alerta "Meta atingida!".',
    'onboarding.trackModes.tip':
      'O carregamento inicial do arquivo nunca conta: só as linhas escritas depois da conexão fazem seus contadores avançar.',
    'onboarding.trackManage.toc': 'Gerenciar os blocos',
    'onboarding.trackManage.title': 'Corrija, zere, organize',
    'onboarding.trackManage.lede':
      'Um clique em um bloco o expande. Ele mostra o nome completo e as ações.',
    'onboarding.trackManage.r1': 'Um bloco expandido',
    'onboarding.trackManage.a1':
      '<b>Valor atual</b>: corrija o contador à mão. A meta é fixada na criação.',
    'onboarding.trackManage.a2': '<b>Zerar</b>: volta a 0, ou à meta numa contagem regressiva.',
    'onboarding.trackManage.a3': '<b>Remover</b>: confirmação "Sim / Não".',
    'onboarding.trackManage.a4': 'Arraste e solte um bloco para mudar a ordem (no computador).',
    'onboarding.trackManage.r2': 'Limpeza em série',
    'onboarding.trackManage.b1':
      '<b>Botão −</b>: aparece a partir de 3 entradas. Ativa a seleção múltipla.',
    'onboarding.trackManage.b2':
      '<b>Excluir (n)</b>: remove a seleção. Sem seleção, o botão vira "Excluir tudo".',
    'onboarding.trackManage.b3': 'Atenção: a exclusão em série não pede confirmação.',
    'onboarding.recipe.toc': 'Receitas',
    'onboarding.recipe.title': 'Uma receita inteira em um clique',
    'onboarding.recipe.lede':
      'Para um item fabricável, o acompanhamento cria uma contagem regressiva para cada ingrediente.',
    'onboarding.recipe.r1': 'Na busca',
    'onboarding.recipe.a1':
      '<b>Ícone de pergaminho</b>: abre a janela de receita em vez de adicionar o próprio item. Só aparece para um item fabricável.',
    'onboarding.recipe.r2': 'Quantidade e ingredientes',
    'onboarding.recipe.b1':
      '<b>Quantidade</b>: os ingredientes são multiplicados na mesma proporção.',
    'onboarding.recipe.b2':
      '<b>Ingredientes</b>: um ingrediente com receita própria pode ser substituído pelos seus subingredientes, em cascata.',
    'onboarding.recipe.b3':
      '<b>Validar</b>: cria contagens regressivas. Se um ingrediente já é acompanhado, sua meta é somada.',
    'onboarding.fightLive.toc': 'Combate ao vivo',
    'onboarding.fightLive.title': 'Quem bate mais forte, ao vivo',
    'onboarding.fightLive.lede':
      'O combate em curso aparece no topo do cartão Combates, alimentado linha a linha.',
    'onboarding.fightLive.l1':
      '<b>Acumulado / Turno</b>O total do combate, ou o detalhe de um turno. Navegue com ‹ › ou as setas do teclado.',
    'onboarding.fightLive.l2':
      '<b>Dano · Armadura · Cura</b>Muda a estatística exibida pelas duas listas.',
    'onboarding.fightLive.l3': '<b>Inimigos</b>Com seu total. Os homônimos são numerados #1, #2…',
    'onboarding.fightLive.l4':
      '<b>Aliados</b>A barra sob cada nome mostra sua parte do total. Um clique expande o detalhe por feitiço e elemento.',
    'onboarding.fightLive.tip':
      'Várias contas em combate ao mesmo tempo? Uma aba "Combate 1, Combate 2…" aparece para cada uma.',
    'onboarding.fightViews.toc': 'Turno a turno e estatísticas',
    'onboarding.fightViews.title': 'Três leituras de um mesmo combate',
    'onboarding.fightViews.m1':
      '<b>Por feitiço</b> Clique em um combatente: cada feitiço com seu dano, colorido por elemento.',
    'onboarding.fightViews.m2':
      '<b>Turno a turno</b> O seletor "Turno" isola um turno. As setas percorrem o combate.',
    'onboarding.fightViews.m3':
      '<b>Armadura e curas</b> As mesmas listas, para a armadura concedida ou os PV restaurados.',
    'onboarding.fightFix.toc': 'Corrigir uma atribuição',
    'onboarding.fightFix.title': 'O log errou? Corrija',
    'onboarding.fightFix.lede': 'O clique direito abre as correções. Elas ficam memorizadas.',
    'onboarding.fightFix.r1': 'Clique direito em um feitiço',
    'onboarding.fightFix.a1':
      'Reatribua esse feitiço e seu dano a outro combatente, aliado ou inimigo. Disponível na estatística Dano.',
    'onboarding.fightFix.r2': 'Clique direito em um aliado',
    'onboarding.fightFix.b1':
      'Escolha sua classe e seu sexo, em ícones pequenos ou retratos grandes.',
    'onboarding.fightFix.tip':
      'Mais dois gestos: <b>arrastar um nome</b> de uma lista para a outra para corrigir um aliado classificado como inimigo (só no combate em curso), e <b>clique direito em um inimigo</b> para adicioná-lo ao acompanhamento.',
    'onboarding.fightHistory.toc': 'Histórico de combates',
    'onboarding.fightHistory.title': 'Cada combate, arquivado e pesquisável',
    'onboarding.fightHistory.lede':
      'Os 30 últimos combates ficam na memória. Com uma conta, o histórico completo é guardado sem limite.',
    'onboarding.fightHistory.l1': '<b>Busca</b>Filtre por inimigo, aliado ou item de butim.',
    'onboarding.fightHistory.l2':
      '<b>Agrupar</b>Por Dia, por Origem (sessão ou conta, conectado) ou por Masmorras e famílias.',
    'onboarding.fightHistory.l3':
      '<b>Recolher tudo</b>Recolhe ou expande todos os grupos de uma vez.',
    'onboarding.fightHistory.l4':
      '<b>Resultado</b>Vitória, Derrota ou Interrompido. As salas de uma masmorra se agrupam atrás do chefe.',
    'onboarding.fightHistory.m1':
      '<b>Um combate expandido</b> Os mesmos seletores do ao vivo, butim ordenável por nome, quantidade ou raridade (só vitórias), XP por personagem.',
    'onboarding.fightHistory.m2':
      '<b>Conectado: três agrupamentos</b> O modo Origem separa a sessão em curso do histórico da conta.',
    'onboarding.ledger.toc': 'Compras, trocas, pacto',
    'onboarding.ledger.title': 'Seus kamas, sob controle',
    'onboarding.ledger.lede':
      'Três registros automáticos, agrupados por dia, com busca e ordenação. Conectado: "Carregar mais" volta no tempo por semana, mês ou ano.',
    'onboarding.ledger.m1':
      '<b>Compras</b> Uma perda de kamas seguida de uma coleta vira uma compra. As vendas recebidas do Leilão também entram. Clique direito: "+ Acompanhar" ou corrigir o item.',
    'onboarding.ledger.m2':
      '<b>Trocas</b> Kamas e itens dados ou recebidos de outro jogador. As trocas entre seus próprios personagens são ignoradas.',
    'onboarding.ledger.m3':
      '<b>Pacto</b> Cada extração de pacto, com data e hora e a lista dos itens recuperados.',
    'onboarding.recap.toc': 'Resumo',
    'onboarding.recap.title': 'O balanço, da sessão ao ano',
    'onboarding.recap.lede':
      'O cartão Resumo fica recolhido no menu por padrão. Um clique em "Resumo da sessão" o expande.',
    'onboarding.recap.r1': 'Sessão',
    'onboarding.recap.a1':
      'XP, kamas líquidos (o detalhe aparece ao passar o mouse), vitórias-derrotas, desafios, duração, e depois XP por personagem e butim.',
    'onboarding.recap.r2': 'Dia, Mês, Ano',
    'onboarding.recap.b1': '<b>Período</b>: com uma conta, agrega todo o seu histórico.',
    'onboarding.recap.b2': '<b>Navegação</b>: ‹ › ou o calendário para escolher o período.',
    'onboarding.recap.b3': '<b>Detalhe</b>: acumulado, por masmorra e família, ou por tipo.',
    'onboarding.chat.toc': 'Chat',
    'onboarding.chat.lede': 'As mensagens chegam ao vivo. A rolagem pausa assim que você sobe.',
    'onboarding.chat.l1': '<b>Canais</b>Clique em um canal para mostrá-lo ou ocultá-lo.',
    'onboarding.chat.l2':
      '<b>Busca</b>Uma palavra + um canal (ou Global). A busca olha a mensagem e o autor.',
    'onboarding.chat.l3':
      '<b>Suas buscas</b>Uma mensagem correspondente é destacada e toca um som. Nada é ocultado.',
    'onboarding.chat.m1':
      '<b>Chat recolhido</b> Recolhido no menu, o chat mostra um contador das mensagens que correspondem às suas buscas.',
    'onboarding.alerts.toc': 'Alertas de butim',
    'onboarding.alerts.title': 'Nunca mais perca um drop',
    'onboarding.alerts.lede': 'Um item da sua lista cai: som, mensagem e confete.',
    'onboarding.alerts.r1': 'O alerta',
    'onboarding.alerts.a1': 'Ele fecha sozinho após o tempo escolhido, ou fica até você fechá-lo.',
    'onboarding.alerts.r2': 'Perfil › Alertas sonoros',
    'onboarding.alerts.b1': '<b>Testar</b>: toca o som sem esperar um drop real.',
    'onboarding.alerts.b2': '<b>Fechamento</b>: Auto (tempo em segundos) ou Manual.',
    'onboarding.alerts.b3': '<b>Adicionar</b>: qualquer item, além dos 10 padrões.',
    'onboarding.alerts.b4':
      '<b>Alto-falante</b>: silencia este item; a mensagem continua aparecendo. A cruz remove um item adicionado.',
    'onboarding.identity.toc': 'Avatar e apelido',
    'onboarding.identity.title': 'Seu avatar, seu apelido',
    'onboarding.identity.lede': 'Eles aparecem no cabeçalho e no seu perfil.',
    'onboarding.identity.l1': '<b>Apelido</b>Lápis para editar, Enter para validar.',
    'onboarding.identity.l2':
      '<b>Galeria</b>Galeria MMO (retratos de classe) ou fan-arts de Barbottine, Hoopyon, Papetona.',
    'onboarding.identity.l3':
      '<b>Mosaico</b>Clique em um retrato. Ao passar o mouse, aparecem a classe e o sexo.',
    'onboarding.layout.toc': 'Disposição do painel',
    'onboarding.layout.title': 'Um painel do seu jeito',
    'onboarding.layout.lede':
      'Perfil › Personalização. O esquema se atualiza a cada ajuste, e "Redefinir" volta à disposição original.',
    'onboarding.layout.m1':
      '<b>Posição do menu</b> Esquerda, direita, ou em faixa sob o cabeçalho.',
    'onboarding.layout.m2':
      '<b>Posição das metas</b> Linha em cima ou embaixo, coluna à esquerda ou à direita.',
    'onboarding.layout.m3':
      '<b>Agrupamento do histórico</b> Combates, Compras, Trocas, Pacto: um cartão cada, ou agrupados em abas (no mínimo 2).',
    'onboarding.layout.m4':
      '<b>Composição</b> Divisão igual, ou um cartão em destaque com os outros empilhados ao lado.',
    'onboarding.layout.m5': '<b>Exemplo</b> Menu e metas à esquerda.',
    'onboarding.layout.m6': '<b>Exemplo</b> Divisão igual, metas embaixo.',
    'onboarding.layout.tip':
      'Cada cartão tem um botão de recolher no canto superior direito: ele vai para o menu, e um clique o reabre.',
    'onboarding.themes.toc': 'Temas e acessibilidade',
    'onboarding.themes.title': 'Cinco ambientes, três perfis de cor',
    'onboarding.themes.lede': 'Perfil › Acessibilidade. O tema e o modo daltônico se combinam.',
    'onboarding.themes.m1': '<b>Escuro</b>',
    'onboarding.themes.m2': '<b>Ardósia</b>',
    'onboarding.themes.m3': '<b>Pergaminho</b>',
    'onboarding.themes.m4': '<b>Nórdico</b>',
    'onboarding.themes.m5': '<b>Alto contraste</b>',
    'onboarding.themes.m6':
      '<b>Modo daltônico</b> Protanopia/deuteranopia ou tritanopia: a pré-visualização mostra cada cor antes → depois (vitória/derrota, elementos, raridades, canais).',
    'onboarding.roster.toc': 'Personagens e contas',
    'onboarding.roster.title': 'Declare seus personagens',
    'onboarding.roster.lede':
      'O aplicativo reconhece você no log e ignora as trocas entre seus próprios personagens.',
    'onboarding.roster.r1': 'Contas e servidor',
    'onboarding.roster.a1': 'Várias contas possíveis, cada uma renomeável (exceto "Principal").',
    'onboarding.roster.a2': 'Escolha o servidor de cada conta: ele alimenta o selo do cabeçalho.',
    'onboarding.roster.a3': 'Arraste e solte os personagens para mudar a ordem.',
    'onboarding.roster.r2': 'Adicionar um personagem',
    'onboarding.roster.b1':
      'Nome, classe e sexo. A classe não pode mais ser alterada depois da criação: exclua e recrie o personagem se necessário.',
    'onboarding.account.toc': 'Conta e sincronização',
    'onboarding.account.title': 'Seus dados, em todos os seus dispositivos',
    'onboarding.account.lede': 'Iniciar sessão é opcional. Sem conta, tudo fica neste navegador.',
    'onboarding.account.r1': 'Convidado',
    'onboarding.account.a1':
      'Sessão com Discord ou Google, sem senha. "Excluir os dados deste dispositivo" recomeça do zero.',
    'onboarding.account.r2': 'Conectado',
    'onboarding.account.b1': 'Dispositivos conectados: revogue um ou todos.',
    'onboarding.account.b2':
      '"Sincronizar agora" e "Exportar (arquivo)": todos os seus dados, histórico do servidor incluído.',
    'onboarding.account.b3': 'Encerrar sessão, ou excluir a conta.',
    'onboarding.account.b4': 'O conteúdo do chat do jogo nunca é enviado.',
    'onboarding.account.tip':
      'Também sem conta, <b>↓ Exportar</b> e <b>↑ Importar</b> (no topo do perfil) salvam suas configurações em um arquivo JSON.',
    'onboarding.bugReport.toc': 'Relatar um bug',
    'onboarding.bugReport.title': 'Um bug? Envie-nos seu log',
    'onboarding.bugReport.lede':
      'Seu wakfu.log é anonimizado no navegador antes de sair do seu computador.',
    'onboarding.bugReport.r1': 'No topo do perfil',
    'onboarding.bugReport.n1': '<b>↓ Exportar</b> suas configurações para um arquivo JSON.',
    'onboarding.bugReport.n2': '<b>↑ Importar</b> um arquivo exportado.',
    'onboarding.bugReport.n3': '<b>Relatar um bug</b> abre a janela de anonimização.',
    'onboarding.bugReport.r2': 'Anonimizar e depois enviar',
    'onboarding.bugReport.n4':
      '<b>Escolha wakfu.log</b>: a cópia “wakfu-anonymous.log” é baixada sozinha.',
    'onboarding.bugReport.n5':
      '<b>Resumo</b>: jogadores anonimizados, mensagens privadas removidas.',
    'onboarding.bugReport.b1':
      'Anexe o arquivo a um e-mail descrevendo o problema, enviado para contact@wakfu-companion.com.',
    'onboarding.bugReport.tip':
      'Mensagens privadas removidas; nomes, contas, chat público, IPs e caminhos substituídos. O arquivo só sai se você mesmo o enviar.',
    'onboarding.mobile.toc': 'No celular',
    'onboarding.mobile.title': 'No bolso também',
    'onboarding.mobile.lede': 'Numa tela pequena, o painel passa a abas.',
    'onboarding.mobile.m1': '<b>Abas</b> Acompanhamento, Combates, Histórico, Chat, Resumo.',
    'onboarding.mobile.m2': '<b>Acompanhamento</b> Modo e busca sempre visíveis.',
    'onboarding.mobile.m3': '<b>Menu ☰</b> Tema, idioma, servidor, tutorial, perfil.',
    'onboarding.mobile.m4': '<b>Todas as abas</b> Uma folha lista cada cartão.',
    'help.recap.title': 'Resumo',
    'help.recap.body':
      'Resume sua atividade: XP ganha, kamas líquidos (ao passar o mouse, detalha combates, vendas no Leilão, compras e trocas), vitórias-derrotas, desafios concluídos-falhados e duração, e depois XP por personagem e butim.\n\nO cartão fica recolhido por padrão no menu do painel: um clique o expande, seu botão de recolher o fecha de novo.\n\nSem conta, só a sessão em curso (desde a conexão do arquivo) está disponível.\n\nConectado a uma conta, o seletor Sessão/Dia/Mês/Ano agrega todo o seu histórico no período escolhido. As setas ‹ › passam para o período anterior ou seguinte, e o calendário permite escolher um diretamente. O seletor ao lado mostra o detalhe acumulado, por masmorra e família de monstro, ou por tipo.',
    'help.profileIdentity.title': 'Perfil > Identidade',
    'help.profileIdentity.body':
      'Escolha o apelido e o avatar exibidos no cabeçalho e no seu perfil.\n\nO apelido se edita com o lápis: Enter valida, Esc cancela.\n\nA "Galeria MMO" oferece o retrato de cada classe, em versão masculina e feminina. As galerias de fan-art (Barbottine, Hoopyon, Papetona) são carregadas do site da Ankama.\n\nClique em um retrato para escolhê-lo; ao passar o mouse, aparecem a classe e o sexo.',
    'help.profileLayout.title': 'Perfil > Personalização',
    'help.profileLayout.body':
      'Organize o painel: o esquema se atualiza a cada ajuste e "Redefinir" volta à disposição original.\n\nPosição do menu: barra vertical à esquerda ou à direita, ou faixa sob o cabeçalho. O menu lista os cartões recolhidos: um clique reabre um deles.\n\nPosição das metas (seus acompanhamentos): linha em cima ou embaixo, coluna à esquerda ou à direita.\n\nAgrupamento do histórico: Combates, Compras, Trocas e Pacto têm cada um seu cartão, ou se agrupam em abas em um cartão "Histórico" (pelo menos dois marcados). Por padrão, Compras, Trocas e Pacto ficam agrupados.\n\nComposição: divisão igual dos cartões, ou um cartão em destaque com os outros empilhados ao lado, do lado que você escolher.\n\nOrdem dos blocos: arraste um cartão do esquema sobre outro para trocá-los de lugar, ou use as setas que aparecem ao passar o mouse.\n\nConectado a uma conta, essa disposição é sincronizada entre seus dispositivos. No celular, os cartões viram abas.',

    'footer.copyright':
      'WAKFU MMORPG: © 2012-{{year}} Ankama Studio. Todos os direitos reservados. WAKFU e ANKAMA são marcas ou marcas registradas da Ankama na França e/ou em outros países.\nO site WAKFU-COMPANION é um site não oficial sem qualquer vínculo com a Ankama.',
    'footer.notice': 'Aviso legal',
    'footer.privacy': 'Política de privacidade',
    'footer.terms': 'Termos de utilização',
    'footer.build.prefix': 'Build',
    'footer.build': '{{version}} • {{date}}',
    'footer.privacyCommitments.pill': 'Privacidade: os nossos compromissos',
    'footer.privacyCommitments.title': 'O que o Wakfu Companion faz com os seus dados',
    'footer.privacyCommitments.noTracker.title': 'Nenhum rastreador',
    'footer.privacyCommitments.noTracker.body':
      'Sem publicidade nem medição de audiência: os únicos cookies servem ao funcionamento do site.',
    'footer.privacyCommitments.noAccount.title': 'Sem conta por predefinição',
    'footer.privacyCommitments.noAccount.body':
      'Os seus dados ficam no seu navegador. O ficheiro wakfu.log nunca é enviado.',
    'footer.privacyCommitments.export.title': 'Exportação num clique',
    'footer.privacyCommitments.export.body':
      'Todos os seus dados num ficheiro, a partir do separador «Iniciar sessão» do perfil.',
    'footer.privacyCommitments.erase.title': 'Eliminação completa',
    'footer.privacyCommitments.erase.body':
      'A sua conta e todo o seu histórico, a qualquer momento.',
    'footer.privacyCommitments.readPolicy': 'Ler a política de privacidade ›',
    'update.available': 'Uma nova versão está disponível.',
    'update.reload': 'Recarregar',
    'update.dismiss': 'Mais tarde',
    'overlay.announcement.badge': 'Novo',
    'overlay.announcement.title': 'O overlay chegou!',
    'overlay.announcement.text':
      'Seus danos, seus acompanhamentos, seu resumo ao vivo e muito mais, por cima do jogo.',
    'overlay.announcement.availableOn': 'Disponível para',
    'overlay.announcement.and': 'e',
    'overlay.announcement.action': 'Conhecer',
    'overlay.conflict.badge': 'Importante',
    'overlay.conflict.title': 'wakfu.log lido em dobro: seus dados estão distorcidos',
    'overlay.conflict.text':
      'Um overlay Wakfu Companion está pareado com a sua conta, e este site também lê o seu <b>wakfu.log</b>. Os dois enviam então os mesmos combates ao servidor: eles são contados em dobro, o que distorce os dados salvos na sua conta e, portanto, os exibidos no site.',
    'overlay.conflict.solution':
      'O overlay já lê o arquivo por você: a partir de agora você pode usar o site <b>sem wakfu.log</b>.',
    'overlay.conflict.step1': 'Clique em <b>⇄</b> ao lado de <b>wakfu.log</b>, no topo da tela.',
    'overlay.conflict.step1Alt': 'Cabeçalho do site: wakfu.log seguido do botão ⇄ (trocar arquivo)',
    'overlay.conflict.step2': 'Na tela inicial, clique em <b>Continuar sem arquivo de log</b>.',
    'overlay.conflict.step2Alt': 'Botão “Continuar sem arquivo de log” da tela inicial',
    'overlay.conflict.step3':
      'O cabeçalho passa a mostrar <b>Overlay</b>: só o overlay lê o arquivo.',
    'overlay.conflict.step3Alt': 'Cabeçalho do site: Overlay no lugar de wakfu.log',
    'overlay.conflict.action': 'Mudar para o modo overlay',
    'liveTrackingBlocked.badge': 'Importante',
    'liveTrackingBlocked.title': 'Acompanhamento ao vivo bloqueado pelo Chrome',
    'liveTrackingBlocked.text':
      'Uma atualização recente do Chrome impede o site de ler <b>wakfu.log</b> continuamente. O conteúdo do arquivo no momento em que você o soltou foi carregado, mas os novos combates não aparecerão sozinhos.',
    'liveTrackingBlocked.solution':
      'Enquanto o Chrome não traz uma correção, use o <b>overlay</b> para o acompanhamento ao vivo, ou arraste e solte <b>wakfu.log</b> de novo para carregar o que foi adicionado desde então.',
    'liveTrackingBlocked.action': 'Usar o overlay',
    'liveTrackingBlocked.actionVerb': 'Usar',
    'liveTrackingBlocked.collapse': 'Recolher',
    'liveTrackingBlocked.expand': 'Expandir',
    'overlay.download.title': 'Overlay de desktop',
    'overlay.download.intro':
      'Um pequeno aplicativo para baixar no seu computador, que mostra o medidor de dano e seu acompanhamento direto por cima do jogo, vinculado a esta conta.',
    'overlay.download.unsupportedMac':
      'O overlay só funciona no Windows e no Linux: não existe versão para macOS.',
    'overlay.download.unsupportedOther':
      'O overlay só funciona em computadores com Windows e Linux: abra esta página no PC em que você joga.',
    'overlay.download.platformLabel': 'Sistema',
    'overlay.download.platform.windows': 'Windows',
    'overlay.download.platform.linux': 'Linux',
    'overlay.download.windowsAction': 'Baixar para Windows',
    'overlay.download.windowsStep1':
      'Execute wakfu-companion-overlay.exe, nada para instalar nem descompactar.',
    'overlay.download.windowsStep2':
      'Se o Windows mostrar "O Windows protegeu o computador", clique em "Mais informações" e depois em "Executar assim mesmo".',
    'overlay.download.pairStep':
      'Na primeira execução, o overlay mostra um código: confirme-o neste site para vinculá-lo à sua conta.',
    'overlay.download.linuxCommandLabel':
      'Instalação em um único comando, para colar em um terminal:',
    'overlay.download.copy': 'Copiar',
    'overlay.download.copied': 'Copiado!',
    'overlay.download.copyTooltip': 'Copiar o comando',
    'overlay.download.linuxStep1':
      'O script baixa a versão mais recente, verifica sua integridade, instala em ~/.local/bin e adiciona ao menu de aplicativos, sem permissões de administrador.',
    'overlay.download.linuxStep2':
      'Depois, o overlay inicia sozinho; mais tarde, encontre-o no menu de aplicativos ("Wakfu Companion Overlay").',
    'overlay.download.linuxScriptAction': 'Baixar o script de instalação',
    'overlay.download.linuxScriptTooltip':
      'O mesmo script do comando acima, execute-o com: sh install-wakfu-companion-overlay.sh',
    'overlay.download.linuxBinaryAction': 'Só o binário',
    'overlay.download.linuxBinaryTooltip':
      'O programa sem instalação: torne-o executável (chmod +x wakfu-companion-overlay, ou Propriedades → Permitir execução) e depois execute-o.',
    'overlay.download.size': '{{n}} MB',
    'overlay.download.version': 'Versão {{version}}',
    'overlay.download.versionDated': 'Versão {{version}} de {{date}}',
    'overlay.download.versionUnavailable': 'Número de versão indisponível no momento',
    'overlay.download.notes': 'novidades',
    'overlay.download.autoUpdate': 'Depois, o overlay se atualiza sozinho.',
    'auth.login.panelTitle': 'Iniciar sessão',
    'auth.login.panelTitleConnected': 'Sessão',
    'auth.login.intro':
      'Inicie sessão com Discord ou Google para recuperar as suas definições, personagens e acompanhamento em todos os seus dispositivos.',
    'auth.login.discord': 'Discord',
    'auth.login.google': 'Google',
    'auth.login.introConnected':
      'Tem sessão iniciada com {{provider}}. As suas definições, personagens e acompanhamento seguem-no em todos os seus dispositivos.',
    'auth.login.linked': 'Associado',
    'auth.login.consent': 'Ao iniciar sessão, aceita as {{terms}} e a {{privacy}}.',
    'auth.login.consentTerms': 'condições de utilização',
    'auth.login.consentPrivacy': 'política de privacidade',
    'auth.login.guestNote':
      'Iniciar sessão é opcional: sem conta a aplicação funciona exatamente da mesma forma e todos os seus dados ficam neste navegador.',

    'auth.error.cancelled': 'Início de sessão cancelado.',
    'auth.error.state':
      'O pedido de início de sessão expirou ou não pôde ser verificado. Tente novamente.',
    'auth.error.rateLimited': 'Demasiadas tentativas. Tente novamente dentro de alguns minutos.',
    'auth.error.emailTakenDiscord':
      'Este e-mail já é usado por uma conta criada com o Discord. Inicie sessão com o Discord.',
    'auth.error.emailTakenGoogle':
      'Este e-mail já é usado por uma conta criada com o Google. Inicie sessão com o Google.',
    'auth.error.emailTaken': 'Este e-mail já é usado por uma conta criada com outro fornecedor.',
    'auth.error.generic': 'Não foi possível iniciar sessão. Tente novamente.',
    'auth.error.sync': 'A sincronização de dados falhou. Tente mais tarde.',
    'auth.error.logoutUnsynced':
      'Algumas alterações ainda não chegaram à sua conta: apagar agora os dados deste dispositivo iria perdê-las. Tente novamente quando a sincronização voltar, ou termine a sessão sem apagar.',

    'auth.account.identity': 'Identidade',
    'auth.account.deviceTitle': 'Este dispositivo',
    'auth.account.name': 'Nome apresentado',
    'auth.account.noName': 'Não definido',
    'auth.account.email': 'E-mail',
    'auth.account.noEmail': 'Não fornecido',
    'auth.account.providers': 'Acessos associados',
    'auth.account.singleProviderHint':
      'Uma conta usa um único fornecedor: inicie sessão sempre com o indicado acima.',
    'auth.account.sessions': 'Dispositivos com sessão iniciada',
    'auth.account.sessionsCountOne': '{{count}} dispositivo',
    'auth.account.sessionsCountMany': '{{count}} dispositivos',
    'auth.account.refresh': 'Atualizar',
    'auth.account.sessionsLoading': 'A carregar…',
    'auth.account.sessionsEmpty': 'Nenhuma sessão ativa.',
    'auth.account.currentSession': 'este dispositivo',
    'auth.account.lastUsed': 'Última atividade: {{date}}',
    'auth.account.revoke': 'Terminar sessão neste dispositivo',
    'auth.account.revokeAll': 'Terminar sessão em todos os dispositivos',
    'auth.account.unknownDevice': 'Dispositivo desconhecido',
    'auth.account.data': 'Os meus dados',
    'auth.account.dataText':
      'As suas definições, personagens, acompanhamento e filtros de chat podem ser guardados na sua conta. O conteúdo do chat do jogo nunca sai deste dispositivo.',
    'auth.account.export': 'Exportar (ficheiro)',
    'auth.account.exporting': 'A preparar a exportação…',
    'auth.account.exportTooltip':
      'Transfere um ficheiro JSON com a configuração deste dispositivo e, se tiver sessão iniciada, tudo o que a sua conta contém nos nossos servidores: identidade, sessões, histórico completo.',
    'auth.account.exportFailed':
      'A exportação falhou (não foi possível contactar o servidor). Nenhum ficheiro foi produzido: tente novamente.',
    'auth.account.syncNow': 'Sincronizar agora',
    'auth.sync.idle': 'Configuração atualizada na sua conta',
    'auth.sync.pending': 'Alterações a aguardar envio',
    'auth.sync.syncing': 'A sincronizar…',
    'auth.sync.error':
      'Sincronização indisponível de momento — os seus dados continuam guardados neste dispositivo',
    'auth.sync.lastSynced': 'última sincronização às {{date}}',
    'auth.sync.historyQuota':
      'O histórico já não está a ser enviado: a sua conta atingiu o limite de combates registados. Nada se perde — os novos elementos ficam em espera neste dispositivo.',
    'auth.account.danger': 'Conta',
    'auth.account.logout': 'Terminar sessão',
    'auth.account.delete': 'Eliminar a minha conta',
    'auth.account.deleteConfirm': 'Eliminar definitivamente a conta?',
    'auth.account.logoutConfirm': 'Terminar sessão neste navegador?',
    'auth.account.logoutWipeConfirm': 'Terminar sessão e apagar os dados deste navegador?',
    'auth.account.revokeConfirm': 'Terminar sessão neste dispositivo?',
    'auth.account.revokeAllConfirm': 'Terminar sessão em todos os dispositivos, incluindo este?',
    'auth.account.wipeLocal': 'Eliminar os dados deste dispositivo',
    'auth.account.wipeLocalConfirm': 'Apagar todos os dados deste dispositivo?',
    'auth.account.wipeLocalHint':
      'Definições, personagens, acompanhamento, histórico local, filtros de chat e ficheiro memorizado: a aplicação recomeça do zero neste dispositivo. Sem efeito sobre uma eventual conta.',
    'auth.account.logoutWipeLocal':
      'Ao terminar sessão, apagar os dados da minha conta deste navegador (perfil, personagens, acompanhamento, filtros de chat, disposição)',
    'auth.account.logoutWipeLocalHint':
      'Útil num computador partilhado. Por predefinição, estes dados ficam neste dispositivo após terminar sessão e a aplicação continua a funcionar em modo convidado. Continuam na sua conta e voltam no próximo início de sessão.',
    'auth.account.deleteLocalToo':
      'Apagar também os dados deste dispositivo (definições, personagens, acompanhamento, histórico local, ficheiro memorizado)',
    'auth.account.deleteHint':
      'A eliminação apaga definitivamente a conta e todos os dados associados no servidor. Os dados deste navegador são mantidos, salvo se ativar a opção acima: nesse caso a aplicação recomeça do zero neste dispositivo.',

    'auth.migration.title': 'Os seus dados',
    'auth.migration.uploadText': 'Quer guardar os dados deste navegador na sua conta?',
    'auth.migration.uploadAction': 'Guardar na conta',
    'auth.migration.later': 'Mais tarde',
    'auth.migration.downloadText':
      'A sua conta contém dados guardados. Quer recuperá-los neste dispositivo?',
    'auth.migration.downloadAction': 'Recuperar neste dispositivo',
    'auth.migration.conflictText':
      'Este navegador e a sua conta contêm dados. Quais quer manter? Os outros serão substituídos.',
    'auth.migration.conflictHint':
      'Nada é fundido automaticamente: exporte primeiro os seus dados para um ficheiro se quiser manter uma cópia de ambos.',
    'auth.migration.keepLocal': 'Manter os deste navegador',
    'auth.migration.keepRemote': 'Manter os da conta',
    'auth.migration.remoteUpdatedAt': 'Dados da conta guardados em {{date}}.',

    'legal.notice.title': 'Aviso legal',
    'legal.notice.body':
      'Última atualização: 20 de setembro de 2026\n\n## 1. Editor\n\nOumbra, programador independente — projeto pessoal sem fins lucrativos. Contacto: contact@wakfu-companion.com\n\n## 2. Alojamento\n\nA aplicação e a sua interface de programação estão alojadas na Cloudflare, Inc. (101 Townsend Street, San Francisco, CA 94107, Estados Unidos). Os dados de conta são armazenados numa base de dados PostgreSQL gerida pela Databricks, Inc., operadora do serviço Neon (160 Spear Street, Suite 1300, San Francisco, CA 94105, Estados Unidos), em servidores localizados no Reino Unido (região de Londres), país reconhecido pela Comissão Europeia como assegurando um nível de proteção adequado (decisão de adequação de 21 de dezembro de 2025, válida até 2031). Estes fornecedores podem registar informações técnicas padrão (endereço IP, user-agent) segundo as suas próprias políticas.\n\n## 3. Propriedade intelectual\n\n«Wakfu» e todos os elementos do jogo (nomes, imagens, universo) são propriedade da Ankama Games. O Wakfu Companion não é editado, alojado nem aprovado pela Ankama e não mantém qualquer vínculo com essa empresa. Os ícones de objetos e monstros apresentados provêm de projetos comunitários de terceiros (ver wakassets) e dos servidores oficiais do jogo, utilizados para fins meramente ilustrativos e não comerciais. O overlay de ambiente de trabalho incorpora ainda elementos de interface, ícones de feitiços e retratos de classe provenientes do jogo, que permanecem propriedade da Ankama Games e servem apenas para reproduzir o aspeto do jogo por cima da sua janela. Qualquer conteúdo pertencente à Ankama será retirado mediante simples pedido da sua parte, dirigido ao endereço de contacto abaixo.\n\n## 4. Código-fonte\n\nEste projeto está disponível no GitHub em github.com/oumbra/wakfu-companion.\n\n## 5. Contacto\n\nPara qualquer questão relacionada com este aviso legal, escreva para contact@wakfu-companion.com ou abra uma issue no repositório GitHub.',
    'privacy.notice.title': 'Política de privacidade',
    'privacy.notice.body':
      'Última atualização: 28 de novembro de 2026\n\n## 1. Dados pessoais\n\nO Wakfu Companion pode ser utilizado <b>sem conta</b> (modo predefinido) ou <b>com conta</b>, à sua escolha. Sem conta, não conservamos qualquer dado pessoal: tudo permanece no seu navegador, exceto os registos técnicos padrão (endereço IP, user-agent) que os nossos fornecedores de alojamento podem gerar para qualquer pedido, tal como em qualquer site (ver «Alojamento» mais abaixo), e a contagem antiabusos descrita no ponto 1.2 (impressão pseudonimizada do seu endereço IP, durante alguns minutos), que abrange qualquer visitante. Com conta, os dados descritos no ponto 1.2 são também conservados nos nossos servidores. O Wakfu Companion existe também como overlay de ambiente de trabalho (uma aplicação nativa para Windows e Linux, com código-fonte público em github.com/Oumbra/wakfu-companion-overlay) que lê o mesmo ficheiro wakfu.log e alimenta a mesma conta: o que faz de específico é descrito no ponto 1.4.\n\nO conteúdo do chat do jogo <b>nunca</b> é enviado para os nossos servidores, com ou sem sessão iniciada: contém mensagens de outros jogadores que não deram qualquer consentimento. Da mesma forma, o próprio ficheiro wakfu.log nunca é carregado.\n\n## 1.1 Modo convidado (predefinido)\n\nAs suas definições, personagens declaradas, histórico de combates, lista de seguimento e a referência ao ficheiro wakfu.log selecionado são guardados apenas no armazenamento local do seu navegador (localStorage / IndexedDB). Estes dados nunca saem do seu dispositivo.\nA aplicação lê o seu ficheiro wakfu.log localmente, através da API File System Access do seu navegador, para extrair kamas, XP, combates e chat. Este processamento é totalmente local: o conteúdo do ficheiro nunca é enviado para lado nenhum.\n\n## 1.2 Modo com sessão iniciada\n\nSe optar por criar uma conta, o início de sessão é feito exclusivamente através do Discord ou da Google: não gerimos, não recebemos nem armazenamos qualquer palavra-passe. São então conservados nos nossos servidores: o seu e-mail verificado e o nome apresentado fornecidos pelo fornecedor, o seu identificador de conta nesse fornecedor, a data das suas sessões e o navegador/sistema utilizado, o seu histórico de combates, compras, trocas e extrações de pacto (sem limite, ao contrário do modo convidado — um combate é registado com o nome, a classe e os danos, curas e feitiços de cada participante, aliados incluídos, portanto potencialmente outros jogadores), bem como os seus dados de configuração (perfil, personagens, lista de seguimento, filtros de pesquisa do chat, correções manuais de atribuição de danos e objetos, preferências de apresentação), sincronizados automaticamente com a sua conta enquanto mantiver a sessão iniciada. A isto junta-se um indicador «histórico recuperado pelo overlay: sim/não», ativado quando o overlay de ambiente de trabalho (ponto 1.4) confirma ter recuperado a totalidade do seu histórico online: serve unicamente para avisar por e-mail, antes do encerramento do serviço online, as contas que ainda não tenham recuperado o seu histórico, e desaparece com a conta. Uma troca registada no histórico contém o nome da personagem com quem trocou, como qualquer registo de transação; da mesma forma, os seus filtros de chat, que você mesmo cria, podem conter o nome de um jogador se optar por seguir as suas mensagens em particular — nunca o conteúdo das próprias mensagens, que como referido nunca é transmitido (ver ponto 1); e as suas correções manuais de atribuição (reatribuir um dano ou um objeto a outra personagem) incluem o nome da personagem em causa, que pode ser o de outro jogador. São então colocados três cookies estritamente necessários — o que o mantém com sessão iniciada, um cookie anti-CSRF e um cookie temporário durante o redirecionamento para o Discord ou a Google —, descritos, juntamente com o cookie comum a todos os visitantes, no ponto 2.1. Para impedir tentativas automatizadas de início de sessão e a extração do nosso referencial por automatismos, os nossos servidores contam ainda, por endereço IP, os pedidos recebidos nas páginas de início de sessão e na emissão do token de aplicação (ponto 2.1 — qualquer visitante, cerca de uma vez a cada 12 horas): apenas uma impressão pseudonimizada do endereço (resumo com chave secreta, não reversível) é registada na nossa base de dados durante uma janela de 10 minutos, nunca associada à sua conta nem utilizada para outros fins. Pelo mesmo motivo, as escritas de histórico, as consultas de estatísticas, o registo de definições e a confirmação de recuperação do histórico pelo overlay são também contados por conta (identificador da conta, sem o endereço IP), na mesma tabela e durante a mesma janela de 10 minutos.\n\n## 1.3 Bases legais\n\nO tratamento dos dados do modo com sessão iniciada assenta em dois fundamentos distintos (artigo 6.º do RGPD): a execução do contrato que o vincula a nós a partir da criação de uma conta, para tudo o que nos pedir explicitamente para conservar (perfil, personagens, lista de seguimento, histórico, filtros de chat); e o nosso interesse legítimo em garantir a segurança e o bom funcionamento do serviço, para os dados técnicos de ligação (data das sessões, navegador/sistema, país e navegador/sistema de um pedido de emparelhamento do overlay, e a contagem temporária por endereço IP e por conta descrita no ponto 1.2) — necessários para detetar um uso abusivo, diagnosticar um incidente e permitir-lhe reconhecer e revogar um dispositivo ligado à sua conta. Estes mesmos fundamentos aplicam-se ao overlay de ambiente de trabalho (ponto 1.4), que não passa de outra forma de alimentar a sua conta.\nOs nomes de outros jogadores que figuram no seu histórico (participantes num combate, parceiro de uma troca) ou nos seus filtros de chat e correções de atribuição são tratados com base no nosso interesse legítimo (artigo 6.º, n.º 1, alínea f), do RGPD): devolver-lhe um histórico fiel, como qualquer registo de partida ou de transação. Este interesse é ponderado com o deles: trata-se de alcunhas de jogo já visíveis para todos os jogadores presentes, sem qualquer mensagem de chat nem qualquer outro dado sobre eles, conservadas apenas no histórico da conta que os encontrou, acessíveis unicamente ao seu titular e nunca tornadas públicas. Qualquer jogador pode pedir a remoção da sua alcunha escrevendo-nos para contact@wakfu-companion.com (ver ponto 6). A alcunha removida é então substituída em todos os históricos e conservada, sozinha, numa lista de oposição, para que nenhuma sincronização posterior a faça reaparecer.\n\n## 1.4 Overlay de ambiente de trabalho\n\nO overlay de ambiente de trabalho é uma aplicação que instala no seu computador, distinta do site, que lê o mesmo ficheiro wakfu.log com o mesmo analisador. Apenas esse ficheiro é lido, no seu computador; tal como no site, o conteúdo do chat nunca é enviado nem escrito em disco, e o próprio ficheiro nunca é carregado. O overlay não conhece nem o seu e-mail nem a sua palavra-passe: liga-se à sua conta através de um código de emparelhamento de utilização única, válido durante 5 minutos, que confirma no site, e conserva depois um token de sessão no porta-chaves do seu sistema (Gestor de Credenciais no Windows, Secret Service no Linux) ou, na sua falta, num ficheiro local. Para o ajudar a detetar um pedido que não venha de si, os nossos servidores conservam, durante esse pedido, o país deduzido pelo nosso fornecedor Cloudflare (nunca o endereço IP) e o navegador/sistema, truncado, do dispositivo que o emitiu: são apresentados na página de confirmação e apagados quando o pedido expira (o mais tardar na purga diária). Este token tem a mesma duração que o cookie do site: 30 dias móveis, com um limite de 180 dias após o emparelhamento, mesmo que renovado (ver ponto 5); o overlay pode renová-lo por si próprio pelo caminho (um token novo substitui o antigo, sem novo emparelhamento). Esse dispositivo aparece entre as suas sessões ativas no separador «Iniciar sessão» do perfil e pode ser revogado aí a qualquer momento.\nEnquanto nenhuma conta estiver emparelhada, nada sai do seu computador. Uma vez emparelhado, o overlay envia aos nossos servidores o que o site registaria em seu nome no modo com sessão iniciada (ver 1.2): os seus combates — com o nome, a classe, os danos, as curas e os feitiços de cada participante, aliados incluídos, logo potencialmente outros jogadores —, as suas compras, as suas trocas (com o nome do parceiro), as suas extrações de pacto, as suas personagens, as suas definições de alerta e os seus filtros de pesquisa do chat, bem como os seus contadores de seguimento. Nunca é enviada telemetria nem relatórios de falhas.\nUma opção de notificação de turno (apenas Windows, desativada por predefinição) captura a imagem da janela do jogo durante os seus combates para reconhecer o nome da sua personagem por comparação de imagens, localmente e sem reconhecimento de texto: essas capturas nunca são enviadas; apenas uma pequena imagem do nome das suas personagens é conservada no seu computador, até que a apague.\nO overlay conserva no seu computador (em %APPDATA% no Windows, ~/.config e ~/.local/share no Linux) a sua configuração (incluindo o caminho do ficheiro wakfu.log), o token de sessão, os combates em curso (apagados no fim do combate, ou no arranque seguinte se tiverem mais de 24 h), os dados à espera de envio enquanto o servidor estiver inacessível, as suas caches de dados de referência e de ícones, e um registo técnico conservado 14 dias, nunca transmitido, que não contém nenhum nome de personagem, nenhum nome de outro jogador nem conteúdo do chat (salvo se ativar você mesmo o «registo detalhado» para diagnosticar um problema: recebe então o nome das suas personagens e o caminho do ficheiro, sem que por isso seja enviado). Terminar sessão apaga o token — no seu computador e nos nossos servidores, onde a sessão é eliminada —, os combates em curso, os contadores de seguimento, a imagem dos nomes e o conteúdo do registo; o botão «Eliminar os dados locais» (separador Definições, secção «Conta», acessível também a partir do ecrã de início de sessão) apaga tudo o resto e fecha o overlay.\nO overlay contacta um único serviço de terceiros a partir do seu computador: o GitHub (github.com), a cada arranque, para verificar se existe uma nova versão — sem transmitir qualquer identificador nem número de versão. O GitHub recebe então o seu endereço IP, como qualquer site que visite. Os ícones de objetos, monstros e feitiços apresentados são servidos pelos nossos servidores, que os retransmitem a partir do projeto comunitário wakassets: esse projeto não vê nem o seu endereço IP nem a lista de ícones que pede. O overlay nunca contacta os servidores do jogo.\n\n## 1.5 Mensagens enviadas por e-mail\n\nSe nos escrever (pergunta, exercício dos seus direitos, relatório de bug), recebemos o seu endereço de e-mail e o conteúdo da sua mensagem, anexos incluídos. São usados apenas para lhe responder e corrigir o problema relatado, com base no nosso interesse legítimo em prestar suporte e garantir o bom funcionamento do serviço (artigo 6.1.f do RGPD), e são eliminados no máximo 12 meses após a resolução do seu pedido. O ficheiro wakfu.log anexado a um relatório de bug é anonimizado no seu navegador antes de ser descarregado (botão «Relatar um bug» do perfil): mensagens privadas removidas, nomes de jogador, identificadores e dados técnicos substituídos — nada é enviado enquanto não o enviar você mesmo.\n\n## 2. Serviços de terceiros\n\nOs ícones de objetos, monstros e tipos provenientes do projeto comunitário wakassets são servidos pelos nossos servidores, que os retransmitem: esse projeto não vê nem o seu endereço IP nem a lista de ícones que consulta. Apenas as galerias de avatares oficiais propostas na página de perfil, para ilustrar as suas personagens, continuam a ser carregadas diretamente pelo seu navegador a partir de static.ankama.com (sem lhe transmitir a página de origem): o seu navegador comunica então diretamente com esse servidor, que recebe o seu endereço IP tal como para qualquer imagem carregada na web, segundo a respetiva política de privacidade. O overlay de ambiente de trabalho, por sua vez, recebe todos os seus ícones dos nossos servidores e consulta apenas o GitHub, a cada arranque, para as suas atualizações (ver 1.4). Se iniciar sessão, o Discord ou a Google trata o seu pedido segundo a sua própria política de privacidade. Por fim, para reservar o nosso referencial de dados do jogo ao site e ao overlay, o site verifica no máximo uma vez a cada 12 horas que o pedido provém de um navegador e não de um automatismo, através do Cloudflare Turnstile, um serviço do nosso alojador Cloudflare: analisa sinais técnicos do seu navegador, sem teste a resolver na maioria dos casos e sem cookies (conserva apenas, no armazenamento local do seu próprio domínio, um token técnico de verificação), segundo a política de privacidade da Cloudflare; os nossos servidores colocam depois um cookie técnico estritamente necessário (wc_app, 12 horas, sem dados pessoais) que lhe evita repetir essa verificação.\n\n## 2.1 Cookies\n\nO site coloca no máximo quatro cookies, todos estritamente necessários ao funcionamento do serviço (técnicos, não publicitários, sem rastreio nem dados pessoais), o que os dispensa de consentimento: wc_app (12 horas, qualquer visitante) atesta que a verificação Turnstile descrita acima foi passada; __Host-wc_session (30 dias móveis, prolongados a cada utilização, no máximo 180 dias após o início de sessão) mantém-no com sessão iniciada; __Host-wc_csrf (mesma duração) impede outro site de agir em seu nome; __Host-wc_oauth_state (10 minutos) liga o redirecionamento para o Discord ou a Google ao seu navegador. Os dois cookies de sessão podem ser revogados a qualquer momento no separador «Iniciar sessão» do perfil (ver também o ponto 5 para os prazos).\n\n## 3. Alojamento\n\nA aplicação e a sua interface de programação estão alojadas na Cloudflare, Inc. (101 Townsend Street, San Francisco, CA 94107, Estados Unidos). Os dados de conta são armazenados numa base de dados PostgreSQL gerida pela Databricks, Inc., operadora do serviço Neon (160 Spear Street, Suite 1300, San Francisco, CA 94105, Estados Unidos), em servidores localizados no Reino Unido (região de Londres), país reconhecido pela Comissão Europeia como assegurando um nível de proteção adequado (decisão de adequação de 21 de dezembro de 2025, válida até 2031). Estes fornecedores podem registar informações técnicas padrão (endereço IP, user-agent) segundo as suas próprias políticas.\n\n## 4. Transferências para fora da União Europeia\n\nOs dados de conta são armazenados no Reino Unido (ver «Alojamento» acima), país abrangido por uma decisão de adequação da Comissão Europeia (21 de dezembro de 2025, válida até 2031) que autoriza esta transferência sem garantias adicionais; vários dos nossos fornecedores são, além disso, empresas sediadas nos Estados Unidos, o que implica um possível acesso administrativo a partir desse país. A Cloudflare, Inc., a Discord, Inc. e a Google LLC estão cada uma certificadas no âmbito do Data Privacy Framework UE-Estados Unidos, um mecanismo reconhecido pela Comissão Europeia como garantindo um nível de proteção adequado; a Databricks, Inc. (operadora do serviço Neon) enquadra estas transferências através de cláusulas contratuais-tipo. A GitHub, Inc., empresa norte-americana, não recebe do overlay de ambiente de trabalho mais do que o seu endereço IP (verificação de atualizações, ver 1.4), segundo a sua própria política de privacidade.\n\n## 5. Prazos de conservação\n\nSem conta, os seus dados permanecem no seu navegador até que os apague você mesmo (botão «Eliminar os dados deste dispositivo» do separador «Iniciar sessão» do perfil, ou esvaziamento do armazenamento do navegador) — ou, para o overlay de ambiente de trabalho, no seu computador, com os prazos próprios de cada ficheiro descritos no ponto 1.4: não detemos nenhuma cópia, pelo que não há nada que possamos conservar ou apagar em seu nome.\n\nCom conta, os seus dados de configuração, o seu histórico e as suas informações de sessão (data, navegador/sistema, dispositivos emparelhados através do overlay) são conservados enquanto a sua conta estiver ativa. Uma conta sem qualquer atividade durante <b>12 meses consecutivos</b> (nenhum início de sessão no site, nenhuma utilização do overlay emparelhado) é <b>eliminada automaticamente</b>, juntamente com todos estes dados, exatamente como se a tivesse eliminado você mesmo. Não enviamos nenhum e-mail de aviso: este prazo é a única informação, e basta iniciar sessão para o reiniciar. Para as contas existentes à data desta política, o prazo conta a partir dessa data. O cookie de ligação do site e o token de sessão do overlay de ambiente de trabalho (ver 1.2 e 1.4) expiram ambos automaticamente ao fim de 30 dias móveis, prolongados a cada utilização, e no máximo 180 dias após o início de sessão ou o emparelhamento inicial. Os dados de um pedido de emparelhamento do overlay (país, navegador/sistema, ver 1.4) são apagados quando o pedido expira, 5 minutos depois, e o mais tardar na purga diária. Uma sessão expirada, ou que tenha revogado, desaparece de imediato do separador «Iniciar sessão» do perfil e o seu registo (data, navegador/sistema) é apagado dos nossos servidores 30 dias depois. A contagem antiabusos por endereço IP e por conta (ponto 1.2) é apagada ao fim de uma janela de 10 minutos. O volume total do seu histórico, um simples número de bytes que serve para limitar o espaço ocupado por cada conta, é conservado enquanto a conta existir. Em qualquer caso, eliminar a sua conta (separador «Iniciar sessão» do perfil) apaga de imediato e sem demora todos estes dados, tal como descrito a seguir.\nPor predefinição, terminar sessão não apaga a cópia dos seus dados de configuração que este navegador guarda localmente, ao contrário do overlay de ambiente de trabalho, que apaga a sua ao terminar sessão (ver 1.4). Num computador partilhado, ative antes de terminar sessão a opção «Ao terminar sessão, apagar os dados da minha conta deste navegador» do separador «Iniciar sessão» do perfil, ou utilize depois o botão «Eliminar os dados deste dispositivo», disponível nessa mesma página assim que tiver terminado sessão.\n\n## 6. Os seus direitos\n\nO RGPD concede-lhe vários direitos sobre os seus dados pessoais, exercíveis a qualquer momento escrevendo para contact@wakfu-companion.com ou, quando possível, diretamente a partir da aplicação.\n<b>Direito de acesso</b>: obter uma cópia dos dados que lhe dizem respeito. O botão «Exportar» do separador «Iniciar sessão» do perfil transfere de imediato, num único ficheiro, tudo o que detemos: os seus dados de configuração (perfil, personagens, lista de acompanhamento, filtros de chat, correções de atribuição, preferências de apresentação), o seu endereço de e-mail e o seu nome apresentado, os seus identificadores no Discord ou na Google, as suas sessões (incluindo as revogadas ou expiradas cujo registo ainda não foi apagado) e todo o seu histórico de combates, compras, trocas e extrações de pacto. Pode também escrever-nos para contact@wakfu-companion.com: responderemos no prazo de um mês previsto pelo RGPD.\n<b>Direito de retificação</b>: corrigir um dado incorreto — diretamente a partir do seu perfil para os dados de configuração, ou escrevendo-nos para o resto.\n<b>Direito ao apagamento</b>: eliminar a sua conta e todos os dados associados — botão «Eliminar a minha conta» do separador «Iniciar sessão» do perfil.\n<b>Direito à portabilidade</b>: recuperar os seus dados num formato reutilizável — o ficheiro JSON produzido pelo botão «Exportar» contém todos os dados acima indicados num formato estruturado, de uso corrente e legível por máquina.\n<b>Direito à limitação do tratamento</b> e <b>direito de oposição</b>: escreva-nos para solicitar a limitação de um tratamento ou para se opor a ele; responderemos caso a caso consoante a natureza do pedido.\n\nSem conta, não detemos qualquer dado pessoal seu: continua a ser o único responsável pelos dados armazenados localmente, que pode apagar a qualquer momento através do botão «Eliminar os dados deste dispositivo» do separador «Iniciar sessão» do perfil (proposto também, como opção, ao eliminar uma conta) ou esvaziando o armazenamento do seu navegador e, para o overlay de ambiente de trabalho, através do botão «Eliminar os dados locais» (ver 1.4).\n\n## 7. Perguntas e reclamações\n\nPara qualquer questão relacionada com esta política de privacidade, escreva para contact@wakfu-companion.com ou abra uma issue no repositório GitHub github.com/oumbra/wakfu-companion. Tem também o direito de apresentar uma reclamação junto da autoridade de controlo francesa de proteção de dados (CNIL), em www.cnil.fr.',

    'terms.notice.title': 'Termos gerais de utilização',
    'terms.notice.body':
      'Última atualização: 23 de setembro de 2026\n\n## 1. Objeto\n\nOs presentes termos gerais de utilização (TGU) regem a utilização do Wakfu Companion, uma aplicação web gratuita, desenvolvida como projeto pessoal sem fins lucrativos, sem qualquer vínculo com a Ankama, bem como do seu overlay de ambiente de trabalho (uma aplicação nativa para Windows e Linux, publicada sob licença MIT em github.com/Oumbra/wakfu-companion-overlay, doravante «o overlay»), que se liga à mesma conta. Ao utilizar a aplicação ou o overlay, aceita estes TGU, bem como a política de privacidade.\n\n## 2. Descrição do serviço e posição face à Ankama\n\nO Wakfu Companion é uma ferramenta estritamente passiva: lê localmente, através da API File System Access do seu navegador, o ficheiro de texto (wakfu.log) que o cliente oficial do jogo já escreve no seu disco, sem nunca se ligar a ele, o modificar, nem interagir de qualquer forma com o cliente do jogo. Nenhuma ação de jogo é desencadeada ou assistida pela aplicação; nenhum bot, macro ou automatização está nela integrado.\n\nO overlay lê o mesmo ficheiro wakfu.log, no seu computador, e apresenta o que dele extrai por cima da janela do jogo. Tal como a aplicação, nunca se liga aos servidores da Ankama, não lê a memória do cliente, não modifica nenhum dos seus ficheiros e nunca joga em seu lugar. Duas funções opcionais vão, no entanto, além da simples leitura do ficheiro: os atalhos «Convidar» e «Seguir», bem como a resposta a um alerta de chat, escrevem por si um comando no chat do jogo (uma tecla simulada, que você mesmo aciona de cada vez); a notificação de turno (Windows, desativada por predefinição) lê a imagem da janela do jogo durante um combate para reconhecer o nome da sua personagem. Nada disto sai do seu computador (ver a política de privacidade).\n\nOs termos gerais de utilização da Ankama proíbem, nomeadamente, o uso de bots, de software de automatização e de qualquer programa não autorizado executado juntamente com o jogo, a modificação dos ficheiros do jogo e o uso de qualquer meio de ligação aos jogos não proposto ou aceite pela Ankama. Consideramos que a leitura local de um ficheiro já produzido pelo próprio jogo, sem lhe aceder nem o modificar, se distingue dessas práticas; as duas funções opcionais do overlay acima descritas aproximam-se mais delas, e continua livre de não as utilizar. Trata-se de uma apreciação nossa, que não constitui nem uma autorização da Ankama, nem um compromisso da nossa parte quanto à conformidade da sua utilização. É a sua conta de jogo que está em causa, não a nossa: cabe-lhe a si consultar por sua conta os termos gerais de utilização atuais da Ankama (wakfu.com) e assegurar-se de que a sua utilização do Wakfu Companion os respeita.\n\n## 3. Ausência de garantia sobre os dados apresentados\n\nAs estatísticas, nomes de objetos ou monstros, imagens e outras informações apresentadas resultam da análise do ficheiro wakfu.log e de um referencial de dados do jogo por nós mantido, tanto no site como no overlay; podem conter erros ou aproximações, ou estar temporariamente indisponíveis, nomeadamente após uma atualização do jogo. São fornecidas a título meramente informativo, sem garantia de exatidão, exaustividade ou fiabilidade.\n\nEste referencial tem duas origens. Os objetos e receitas provêm dos dados que a Ankama disponibiliza aos programadores ao abrigo da Licença de utilização de dados WAKFU, para uso pessoal e não comercial; a menção que ela exige figura no rodapé de cada página. Os monstros, famílias de monstros, masmorras e tabelas de saque, que a Ankama não publica ao abrigo dessa licença, foram compilados por nós a partir das informações públicas do próprio jogo, principalmente a sua enciclopédia integrada. Todos estes dados, tal como as imagens do jogo apresentadas, permanecem propriedade da Ankama e são corrigidos ou retirados mediante simples pedido da sua parte (ver o aviso legal).\n\nCom uma conta, o seu histórico de combates e os perfis de personagem a ele associados são conservados nos nossos servidores. Reproduzem informações do jogo (gravações de partidas, perfis de personagem) cuja propriedade a Ankama reserva para si nas suas condições de utilização: conservamo-los apenas para o seu uso, não os publicamos, não os cruzamos entre contas e eliminamo-los juntamente com a sua conta (ver a política de privacidade).\n\n## 4. Limitação de responsabilidade\n\nO Wakfu Companion é fornecido «tal como está», sem garantia de qualquer tipo. Na medida permitida pela lei aplicável, não poderemos ser responsabilizados por qualquer dano direto ou indireto resultante da utilização ou da impossibilidade de utilizar a aplicação ou o overlay, de um dado incorreto apresentado, de uma interrupção do serviço, ou de uma consequência da sua utilização sobre a sua conta de jogo (ver ponto 2).\n\n## 5. Disponibilidade e evolução do serviço\n\nO Wakfu Companion é um projeto pessoal voluntário, desenvolvido nos tempos livres. Reservamo-nos o direito de suspender, alterar ou interromper a totalidade ou parte do serviço a qualquer momento, sem aviso prévio nem obrigação de manutenção. Os seus dados permanecem seus: o botão «Exportar» do separador «Iniciar sessão» do perfil permite-lhe guardar a qualquer momento uma cópia completa num ficheiro (a configuração deste dispositivo e, com conta, tudo o que detemos — ver a política de privacidade), enquanto a aplicação permanecer acessível. Em caso de interrupção definitiva do serviço, procuraremos anunciá-lo com antecedência e dar-lhe tempo para recuperar assim os dados da sua conta. O overlay verifica a cada arranque se existe uma nova versão e propõe-lhe instalá-la; uma versão antiga pode deixar de funcionar com o serviço sem aviso prévio. O seu código-fonte é publicado sob licença MIT, que rege a sua cópia e modificação.\n\n## 6. Idade mínima\n\nO modo convidado, sem conta nem dado transmitido — tanto no site como no overlay enquanto nenhuma conta estiver emparelhada —, é acessível sem qualquer restrição de idade. Criar uma conta implica, por sua vez, a transmissão de um endereço de e-mail através do Discord ou da Google (ver a política de privacidade): em conformidade com a regulamentação francesa, um menor de 15 anos só pode criar uma conta com o consentimento de um titular da autoridade parental.\n\n## 7. Eliminação da conta e comportamentos proibidos\n\nPode eliminar a sua conta a qualquer momento a partir do separador «Iniciar sessão» do perfil (ver a política de privacidade). Reservamo-nos o direito de suspender ou eliminar uma conta em caso de utilização fraudulenta, de tentativa de comprometer a segurança do serviço, ou de incumprimento destes TGU.\n\n## 8. Lei aplicável e contacto\n\nEstes TGU regem-se pela lei francesa. Para qualquer questão, escreva para contact@wakfu-companion.com.',

    'seo.title.main':
      'Wakfu Companion — Tracker de combate, histórico e acompanhamento em tempo real',
    'seo.description.main':
      'Wakfu Companion, a aplicação companheira gratuita para Wakfu: medidor de dano em tempo real (damage meter), histórico de combates, kamas, XP, loot e chat, lendo o seu wakfu.log em direto no navegador.',
    'seo.title.profile': 'Perfil — Wakfu Companion',
    'seo.description.profile':
      'Perfil Wakfu Companion: elenco de personagens, alertas sonoros, lista de seguimento e preferências de visualização.',
    'seo.title.legalNotice': 'Aviso legal — Wakfu Companion',
    'seo.description.legalNotice':
      'Aviso legal do Wakfu Companion: editor, alojamento, propriedade intelectual e contacto.',
    'seo.title.privacyPolicy': 'Política de privacidade — Wakfu Companion',
    'seo.description.privacyPolicy':
      'Política de privacidade do Wakfu Companion: dados recolhidos, modo convidado local, conta opcional e os seus direitos.',
    'seo.title.termsOfService': 'Termos de utilização — Wakfu Companion',
    'seo.description.termsOfService':
      'Termos gerais de utilização do Wakfu Companion: descrição do serviço, posição face à Ankama, garantias e responsabilidade.',
    'nativePair.title': 'Ligar o overlay',
    'nativePair.intro':
      'Escreve o código apresentado pelo overlay Wakfu Companion no teu computador:',
    'nativePair.warning':
      'Confirma apenas se acabaste de iniciar tu próprio o overlay Wakfu Companion no teu computador e este código aparece nele. Nunca confirmes um código recebido por mensagem.',
    'nativePair.codePlaceholder': 'Código do overlay',
    'nativePair.info.title': 'Detalhes do pedido de emparelhamento',
    'nativePair.info.loading': 'A verificar o código…',
    'nativePair.info.country': 'País',
    'nativePair.info.device': 'Dispositivo',
    'nativePair.info.age': 'Pedido',
    'nativePair.info.unknown': 'Desconhecido',
    'nativePair.info.tor': 'Rede Tor',
    'nativePair.info.ageSeconds': 'há {{n}} s',
    'nativePair.info.ageMinutes': 'há {{n}} min',
    'nativePair.info.hint':
      'Estes dados devem corresponder ao teu computador e ao momento em que iniciaste o overlay. Caso contrário, não confirmes.',
    'nativePair.info.unavailable':
      'Os detalhes do pedido estão indisponíveis de momento — confirma apenas se tiveres a certeza de que iniciaste o overlay tu próprio.',
    'nativePair.errorBrowserSessionRequired':
      'Esta confirmação tem de ser feita a partir de um navegador com sessão iniciada na tua conta, não a partir do overlay.',
    'nativePair.confirm': 'Confirmar',
    'nativePair.confirming': 'A ligar…',
    'nativePair.success': 'Overlay ligado! Podes fechar esta página.',
    'nativePair.errorInvalid':
      'Este código é inválido, expirou, ou já foi utilizado — reinicia o emparelhamento a partir do overlay.',
    'nativePair.errorGeneric': 'Ocorreu um erro, tenta novamente.',
    'nativePair.loginPrompt': 'Inicia sessão para confirmar o emparelhamento.',
    'nativePair.errorRateLimited':
      'Demasiadas tentativas — aguarda alguns minutos antes de tentar novamente.',
  },
};
