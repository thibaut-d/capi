import type { Lang } from '@capi/content';

// Libellés d'interface des pages statiques (AGENTS.md § 7 : aucune chaîne visible en dur).
// Les textes de contenu, eux, viennent des champs localisés des fiches (`pick`).
// `{n}` est un emplacement rempli par `fill()` (src/lib/fiche.ts).
export const ui = {
  fr: {
    // — Navigation et pages communes —
    siteName: 'Brindilo', varieties: 'Variétés', guide: 'Guide', app: 'Mon jardin', paths: 'Parcours',
    search: 'Recherche', searchPlaceholder: 'Chercher une variété ou une page',
    searchPlaceholderVarieties: 'Chercher une variété', searchPlaceholderGuide: 'Chercher dans le guide',
    notFound: 'Page introuvable', backHome: "Retour à l'accueil", soon: 'Bientôt', loading: 'Chargement…',
    catalogue: 'Catalogue', mainNav: 'Navigation principale', skipToContent: 'Aller au contenu', otherLanguage: 'English', back: 'Retour : ', settings: 'Réglages',

    // — Recherche généraliste (catalogue § 3) : trois portées, un seul champ —
    searchScopeAll: 'Tout', searchNotInCatalogue: 'Pas encore dans le catalogue',
    searchClosestIntro: 'Peut-être :', searchNoGuideResults: 'Aucune page trouvée', searchSeeAll: 'Voir tout ›',
    searchSeeInGuide: 'Voir aussi dans le guide ›', searchSeeInVarieties: 'Voir aussi les variétés ›',

    // — Filtres du catalogue (catalogue § 4) —
    filterHeat: 'Force', filterTaste: 'Goût', filterSize: 'Taille', filterColors: 'Couleur',
    filterMore: 'Plus de filtres', filterPepper: 'Le piment', filterCulture: 'La culture',
    filterAromas: 'Arômes', filterDecorative: 'Décoratif', filterEarliness: 'Précocité',
    filterEase: 'Facilité', filterProductivity: 'Productivité', filterSmallContainer: 'Petit pot',
    filterCold: 'Tolère le froid', filterHeatTolerance: 'Tolère la chaleur', filterShortSeason: 'Saison courte',
    filterHomeOnly: 'Pousse chez moi', filterSort: 'Trier',
    filterResults: '{{shown}} variétés · {{hidden}} hors de tes filtres',
    filterResultsOne: '1 variété · {{hidden}} hors de tes filtres',
    showMore: 'Voir {{n}} de plus · {{left}} restantes',
    filterUnknown: 'Pas encore connu ({{count}})', filterEmpty: 'Aucune variété',
    filterRelax: 'Retirer le filtre le plus restrictif', filterClose: 'Fermer', filterMinimum: 'au moins {{value}}/5',
    filterHeatMild: 'Doux', filterHeatMedium: 'Moyen', filterHeatHot: 'Fort', filterHeatSuperhot: 'Superhot',
    filterTaste1: 'Pour le piquant', filterTaste2: 'Correct', filterTaste3: 'Bon',
    filterTaste4: 'Très bon', filterTaste5: 'Exceptionnel',
    filterSizeSmall: 'Petite · 50 cm au plus', filterSizeMedium: 'Moyenne · 100 cm au plus', filterSizeLarge: 'Grande',
    filterSortTaste: 'Goût', filterSortHeat: 'Force', filterSortEarliness: 'Précocité',
    filterSortEase: 'Facilité', filterSortProductivity: 'Productivité', filterSortName: 'Nom',
    filterHomeGreat: 'Très adaptée', filterHomeGood: 'Adaptée', filterHomeLimited: 'Possible avec réserves',
    filterHomeNo: 'Pas ici', filterHomeUnknown: 'On ne sait pas',

    // — Classements publics (catalogue § 5) —
    rankingsTitle: 'Classements', rankingsLead: 'Les variétés qui ressortent, critère par critère.',
    compareAdd: 'Comparer', compareAdded: 'Ajoutée', compareBar: 'Comparer ({count}) ›', compareReplace: 'Remplacer {name} ?',
    compareTitle: 'Comparer les variétés', compareLead: 'Les différences qui comptent, carte contre carte.',
    seedInterested: 'Ça m’intéresse', seedOwned: 'J’ai les graines', seedInterestedIcon: 'taste', seedOwnedIcon: 'package',
    seedAddedInterested: 'Ajouté aux envies.', seedAddedOwned: 'Ajouté à « J’ai les graines ».', seedRemoved: 'Retiré de Mes graines.',
    seedSavedHere: 'Tes envies et tes graines sont conservées sur cet appareil.', seedViewList: 'Voir Mes graines →', seedSaveError: 'Enregistrement impossible. Réessaie.',
    familyTitle: 'Air de famille : {name}', familyLead: 'Les variétés rattachées à cette même lignée.', familyLink: 'Famille : {name} ›',
    rankingsSeeAll: 'Voir les classements ›', rankingSparse: 'Peu de variétés notées pour l’instant.',
    catalogueSeeAll: 'Voir toutes les variétés ›', catalogueAllTitle: 'Toutes les variétés',
    catalogueAllBack: 'Revenir au catalogue, avec ses filtres et sa recherche',
    catalogueAllPrev: '‹ Variétés précédentes', catalogueAllNext: 'Variétés suivantes ›',
    filterLoading: 'Chargement de toutes les variétés…',
    rankingBackCatalogue: 'Voir tout le catalogue ›', rankingEstimated: 'estimé', rankingGrade: 'grade {grade}',
    rankingPosition: 'N° {rank}',
    rankingBestTaste: 'Les meilleurs goûts', rankingBestTasteLead: 'Le plaisir en bouche avant la force.',
    rankingEarliest: 'Les plus précoces', rankingEarliestLead: 'Celles qui donnent leurs premiers fruits le plus vite.',
    rankingEasiest: 'Les plus faciles', rankingEasiestLead: 'Les plus simples pour commencer et réussir.',
    rankingBestSmallPot: 'Les meilleures en petit pot', rankingBestSmallPotLead: 'Celles qui tolèrent le mieux un volume contenu.',
    rankingMostDecorative: 'Les plus décoratives', rankingMostDecorativeLead: 'Feuillage, port et fruits qui attirent le regard.',
    rankingBestMild: 'Les meilleurs piments doux', rankingBestMildLead: 'Du goût parmi les forces douces.',
    rankingBestSuperhot: 'Les meilleurs superhots', rankingBestSuperhotLead: 'Du goût même au sommet de l’échelle de force.',

    // — Guide : corps de page, parcours, pages hors parcours —
    doTitle: 'À faire', dontTitle: 'À éviter', seeAlso: 'À lire aussi',
    verdictWatch: 'À surveiller', verdictHarmless: 'Sans danger', verdictUseful: 'Utile', lookalikesOpen: 'Voir la fiche',
    sizeMmRange: '{min} à {max} mm', sizeMmOne: '{min} mm',
    otherPages: 'Pages hors parcours', inThisPath: 'Dans ce parcours',
    previousPage: '‹ Précédent', nextPage: 'Suivant ›', backToPath: 'Revenir au parcours',
    stepOf: 'Étape {n} sur {m}', stepDone: 'Étape {n} terminée', nextStep: 'Étape suivante : {title}', nextStepSoon: 'Étape suivante, bientôt : {title}', pathDone: 'Parcours terminé !', learnMore: 'En savoir plus', goFurther: 'Pour aller plus loin', readingTime: '{n} min de lecture', startPath: 'Commencer', resumePath: "Reprendre à l'étape {n}", stepRead: 'déjà lue',

    // — Glossaire —
    glossary: 'Glossaire', glossaryLead: 'Les mots du piment, expliqués une fois pour toutes.',

    // — Accueil (vitrine) et catalogue —
    homeTagline: 'Le compagnon du piment : des fiches de variétés documentées et un guide pour semer.',
    varietiesLead: 'Le goût, la force, la taille et le temps avant les premiers fruits, variété par variété.',
    guideLead: 'Des pages courtes pour commencer, une étape à la fois.',
    allCatalogue: 'Tout le catalogue ›',
    homeStartSteps: 'Voir les {n} étapes ›', homeEasyTitle: 'Faciles pour débuter', homeEasyLead: 'Les variétés les mieux notées en facilité, en vraie photo.',
    homeGardenLead: 'Tes plants, tes graines et tes lieux de culture, gardés sur cet appareil.',
    notSoldTitle: 'Connues, introuvables dans le commerce',
    notSold: 'Connue, introuvable dans le commerce',
    specialtyOf: 'Spécialité de {n}',
    f1Label: 'F1',

    // — Arômes de la carte (taste.aromas.tags, § 3) —
    aromaFruity: 'fruité', aromaFloral: 'floral', aromaSweet: 'sucré', aromaCitrus: 'agrumes',
    aromaTropical: 'tropical', aromaSmoky: 'fumé', aromaVegetal: 'végétal', aromaEarthy: 'terreux',
    aromaHerbal: 'herbacé', aromaChocolate: 'chocolat', aromaCinnamon: 'cannelle', aromaNutty: 'noisette',
    aromaBerry: 'fruits rouges', aromaApple: 'pomme', aromaMelon: 'melon', aromaCucumber: 'concombre',
    aromaRaisin: 'raisin sec', aromaTomato: 'tomate', aromaCumin: 'cumin', aromaHay: 'foin',

    // — Titres des quatorze sections de la fiche longue —
    identity: 'Identité', scoresPlant: 'Le piment', scoresCulture: 'La culture', numbers: 'En chiffres',
    plant: 'La plante', fruit: 'Le fruit', growing: 'Culture', resistance: 'Ça résiste à quoi ?',
    realWorld: 'Testé en vrai', strengths: 'Points forts', weaknesses: 'Faiblesses', tips: 'Conseils',
    formsAndRelated: 'Formes et proches', suppliers: 'Où trouver des graines',
    unavailable: 'Pourquoi pas de graines ?', whatWeKnow: 'Ce qu’on sait',

    // — Détails (§ 5 : un petit lien gris, jamais un bouton) —
    details: 'Détails ›', sourcesLink: 'Sources ›', sources: 'Sources', supports: 'Soutient', vendorQuotes: 'Ce que disent les vendeurs, mot pour mot',

    // — Identité —
    species: 'Espèce', speciesOther: 'Espèce non précisée', origin: 'Origine', mapLink: 'carte',
    createdBy: 'Créée par', highlight: 'Particularité', nameOrigin: 'Origine du nom',
    tierCommon: 'Courante', tierSpecialty: 'Spécialité', tierRare: 'Rare', tierUnavailable: 'Introuvable',
    supplierCountOne: '1 semencier', supplierCountMany: '{n} semenciers', noSupplier: 'aucune graine dans le commerce',
    stability: 'Stabilité', stabilityStable: 'Population fixée, se ressème conforme',
    stabilityF1: 'Hybride F1, ne se ressème pas conforme', stabilitySelection: 'Sélection en cours',
    stabilityUnstable: 'Instable, les vendeurs le disent', stabilityLandrace: 'Type traditionnel, variable par nature',
    stabilityUnknown: 'Stabilité inconnue', generation: 'Génération annoncée',
    proprietary: 'Variété propre d’un semencier', otherNames: 'Autres noms', family: 'Famille', formsLabel: 'Formes',
    selfFertile: 'Autofertile', allogamy: 'Peut se croiser', selfIncompatible: 'Auto-incompatible',
    yes: 'oui', no: 'non',

    // — Notes —
    outOf: '/5', whyTheseScores: 'Pourquoi ces notes', preciseNumbers: 'Chiffres précis',
    gradeLabel: 'grade', scoville: 'Scoville', vendorFigures: 'Chiffres vendeurs',
    basisMeasured: 'mesuré', basisVendor: 'chiffre vendeur', basisEstimated: 'estimé',
    estimated: 'estimé', observed: 'observé', observations: 'Observations',

    // — En chiffres —
    height: 'Hauteur', maturation: 'Maturation', potMin: 'Pot minimum', potRecommended: 'Pot recommandé',
    afterTransplant: 'après repiquage', afterSowing: 'après semis', forProducing: 'pour produire',
    daysUnit: 'jours', daysShort: 'j',

    // — La plante —
    width: 'Largeur', habit: 'Port', perennial: 'Vit plusieurs années', acceptsPruning: 'Accepte la taille',
    pruningHigh: 'bien', pruningMedium: 'moyennement', pruningLow: 'mal',

    // — Le fruit —
    color: 'Couleur', size: 'Taille', shape: 'Forme', aromas: 'Arômes', burn: 'Brûlure', uses: 'Usages',
    burnFast: 'Rapide', burnSlow: 'Lente', burnShort: 'courte', burnLong: 'longue',
    colorRed: 'rouge', colorOrange: 'orange', colorYellow: 'jaune', colorGreen: 'vert', colorPurple: 'violet',
    colorChocolate: 'chocolat', colorWhite: 'blanc', colorPeach: 'pêche', colorBlack: 'noir',

    // — Culture —
    light: 'Lumière', heat: 'Chaleur', coolNights: 'Nuits fraîches', shortSummer: 'Été court',
    water: 'Eau', seeds: 'Graines',
    lightLow: 'Faible', lightMedium: 'Moyenne', lightHigh: 'Forte', lightVeryHigh: 'Très forte',
    ppfdMin: '≥ {n} PPFD', nightMin: '≥ {n} °C la nuit', dayMax: 'jusqu’à {n} °C',
    heatHigh: 'aime', heatMedium: 'aime', heatLow: 'craint',
    coolNightsHigh: 'supporte', coolNightsMedium: 'moyennement', coolNightsLow: 'non',
    shortSummerHigh: 'adapté', shortSummerMedium: 'limite', shortSummerLow: 'peu adapté',
    droughtHigh: 'Tolère la sécheresse', droughtMedium: 'Arrosage modéré', droughtLow: 'Arrosage régulier',
    seedsStable: 'se ressème conforme', seedsF1: 'ne se ressème pas conforme', seedsSelection: 'sélection en cours',
    seedsUnstable: 'variable d’un lot à l’autre', seedsLandrace: 'se ressème, mais varie', seedsUnknown: 'stabilité inconnue',

    // — Ça résiste à quoi ? / Testé en vrai —
    heatwave: 'Canicule', drought: 'Manque d’eau', frost: 'Gel',
    resistHigh: 'bien', resistMedium: 'moyen', resistLow: 'peu',
    frostNone: 'non', frostLight: 'une nuit légère', frostModerate: 'gel bref', frostHardy: 'repart du pied',
    windowProduction: 'Derrière une fenêtre sans LED', compactPruning: 'Tenu bas par la taille',
    heightHeld: 'tenu à {n} cm', fruitAfterPruning: 'fruits sur la repousse', noFruitAfterPruning: 'pas de fruit sur la repousse',
    minObserved: 'survit à {n} °C', regrowthFromBase: 'repart du collet',
    winterEvidenceFlowering: 'fleurit en hiver', winterEvidenceNewFruitSet: 'noue en hiver',
    winterEvidenceFruitGrowth: 'le fruit grossit en hiver', winterEvidenceFruitMaturation: 'mûrit en hiver',
    winterEvidenceFullCycle: 'cycle complet en hiver', winterEvidenceNone: 'rien en hiver',

    // — Formes et proches —
    alsoIn: 'Existe aussi en', compareWith: 'À comparer avec',
    reasonPatented: 'brevetée', reasonNoVendor: 'graines non diffusées', reasonPrivateLine: 'lignée de particulier',
    reasonDuplicate: 'autre nom d’une fiche existante', noCard: 'pas encore de fiche',

    // — Où trouver des graines —
    sortedForEurope: 'Classés pour l’Europe',
    roleBreeder: 'obtenteur', roleProducer: 'producteur', roleReseller: 'revendeur',
    shipsTo: 'expédie vers {x}', shipsWorldwide: 'expédie partout', shipsEurope: 'expédie dans l’UE',
    shipsToYou: 'expédie chez toi', shipsDomestic: 'expédie dans son pays', shipsUnknown: 'zone d’expédition non précisée',
    bestsellerRank: 'n° {n} de ses ventes', plantsOnly: 'plants seulement',
    moreSuppliers: 'et {n} autres ›', allSuppliers: 'Tous les semenciers', seenOn: 'lu le',
    tierRuleText: 'Courante = au moins {n} semenciers comptés (producteurs et revendeurs à catalogue propre) ; les places de marché ne comptent jamais.',

    // — Clôture —
    shortCardWhy: 'Pourquoi cette fiche est courte :', shortCardOneSupplier: 'un seul semencier trouvé',
    shortCardNoIndependentSource: 'aucune source indépendante trouvée', shortCardRecentSelection: 'sélection récente',
    brandLine: 'CULTIVER · GOÛTER · EXPLORER', contactInvite: 'Tu la cultives ? Dis-nous ce que tu as vu',
    contactInviteInfoOnly: 'Tu as une information ?', contactEmail: 'bonjour@brindilo.com',

    // — Guide visuel : « Ce qu'on met dans le pot » —
    thingsTitle: "Ce qu'on met dans le pot",
    thingsLead: "Ce qu'on mélange à la terre, ce qu'on y apporte, ce qu'on y met pour protéger.",
    thingUseAerate: 'Aérer', thingUseRetain: "Retenir l'eau", thingUseFeed: 'Nourrir', thingUseTopdress: 'Nourrir en surface',
    thingUseCorrectPh: 'Corriger le pH', thingUseProtect: 'Protéger',
    mediumPottingMix: 'Terreau', mediumCoco: 'Coco', mediumLivingSoil: 'Sol vivant', mediumHydro: 'Hydro', mediumGround: 'Pleine terre',
    thingsEmpty: 'Aucune fiche pour ces choix', thingsShowAll: 'Tout afficher',
    thingWhatFor: 'À quoi ça sert', thingWhichMedium: 'Dans quel milieu', thingLimit: 'Limite', allMedia: 'Tous les milieux',
    compareThings: 'Comparer avec', thingSafety: 'Sécurité', thingMeasures: 'Valeurs mesurées',
    thingActsOn: 'Agit sur', thingConditions: 'Conditions', thingsCount: '{n} fiches', thingsCountOne: '1 fiche', thingsBack: "Ce qu'on met dans le pot",

    // — Guide visuel : « Les bêtes du jardin » —
    beastsTitle: 'Les bêtes du jardin',
    beastsLead: "Celles qu'on croise près des plants : lesquelles surveiller, lesquelles laisser, lesquelles aider.",
    beastsBack: 'Les bêtes du jardin', beastRecognize: 'Reconnaître', beastWhere: 'Où on le trouve', beastAction: 'Que faire',
    beastLookalikes: 'Ça lui ressemble', beastProducts: 'Produits contre cette bête', beastLimits: "Limites de l'identification",
    beastRelated: 'Bêtes liées', beastLatinName: 'Nom latin', beastRole: 'Son rôle',

    // — Guide visuel : accueil à cinq boutons et « Explorer » —
    guideActionPath: 'Suivre un parcours', guideActionProblem: 'Mon plant a un problème', guideActionSearch: 'Chercher',
    guideActionExplore: 'Explorer', guideActionChoose: 'Quel piment choisir ?',
    guidePathsTitle: 'Suivre un parcours', guidePathsLead: 'Une suite de pages courtes, dans l’ordre.',
    exploreTitle: 'Explorer', exploreLead: 'Cinq familles, chacune avec ses chapitres.',
    doctorTitle: "Qu'est-ce que tu vois ?", doctorLead: 'Choisis ce qui ressemble le plus à ton plant.',
    familyStart: 'Bien démarrer', familyGrow: 'Faire pousser', familyCare: 'Soigner', familyHarvest: 'Récolter', familyUnderstand: 'Comprendre',
    chapterDemarrer: 'Démarrer et planifier', chapterSemer: 'Semer et lancer les plants', chapterInstaller: 'Installer et équiper',
    chapterClimat: 'Lumière, température et climat', chapterArroser: 'Arroser', chapterNourrir: 'Nourrir',
    chapterTerreauCoco: 'Terreau et coco', chapterSolVivantPleineTerre: 'Sol vivant et pleine terre', chapterHydroAquaponie: 'Hydroponie et aquaponie',
    chapterConduire: 'Conduire la plante et faire mûrir les fruits', chapterProbleme: 'Mon plant a un problème', chapterBetes: 'Les bêtes du jardin',
    chapterRecolterCuisiner: 'Récolter, conserver et cuisiner', chapterComprendrePiment: 'Comprendre le piment',
    chapterVieInvisible: 'La vie invisible du sol', chapterGraines: 'Graines, boutures et croisements',
    forYou: 'pour toi', inPreparation: 'En préparation', methodAndGlossary: 'Méthode et glossaire',
    guideImagesGenerated: 'Images générées',
    guideSuggestionGnats: 'Pour tes plants en pot, à l’intérieur : des moucherons au-dessus du terreau ?',
    guideSuggestionPottingMix: 'Pour ton lieu en terreau : ce qu’on met dans le pot',
    guideSuggestionCoco: 'Pour ton lieu en coco : ce qu’on met dans le pot',
    guideSuggestionLivingSoil: 'Pour ton lieu en sol vivant : ce qu’on met dans le pot',
    guideSuggestionHydro: 'Pour ton lieu en hydro : ce qu’on met dans le pot',
    guideSuggestionGround: 'Pour ton lieu en pleine terre : ce qu’on met dans le pot',

    // — Rails d'ordinateur, images —
    toc: 'Sommaire',
    imageCredit: 'Image', licensePublicDomain: 'Domaine public', licenseGenerated: 'Générée',
  },
  en: {
    siteName: 'Brindilo', varieties: 'Varieties', guide: 'Guide', app: 'My garden', paths: 'Paths',
    search: 'Search', searchPlaceholder: 'Search a variety or a page',
    searchPlaceholderVarieties: 'Search a variety', searchPlaceholderGuide: 'Search the guide',
    notFound: 'Page not found', backHome: 'Back to home', soon: 'Coming soon', loading: 'Loading…',
    catalogue: 'Catalogue', mainNav: 'Main navigation', skipToContent: 'Skip to content', otherLanguage: 'Français', back: 'Back: ', settings: 'Settings',

    searchScopeAll: 'All', searchNotInCatalogue: 'Not in the catalogue yet',
    searchClosestIntro: 'Maybe:', searchNoGuideResults: 'No page found', searchSeeAll: 'See all ›',
    searchSeeInGuide: 'Also see the guide ›', searchSeeInVarieties: 'Also see the varieties ›',

    filterHeat: 'Heat', filterTaste: 'Taste', filterSize: 'Plant size', filterColors: 'Colour',
    filterMore: 'More filters', filterPepper: 'The pepper', filterCulture: 'Growing',
    filterAromas: 'Aromas', filterDecorative: 'Ornamental', filterEarliness: 'Earliness',
    filterEase: 'Ease', filterProductivity: 'Productivity', filterSmallContainer: 'Small pot',
    filterCold: 'Cold tolerant', filterHeatTolerance: 'Heat tolerant', filterShortSeason: 'Short season',
    filterHomeOnly: 'Grows where I live', filterSort: 'Sort',
    filterResults: '{{shown}} varieties · {{hidden}} outside your filters',
    filterResultsOne: '1 variety · {{hidden}} outside your filters',
    showMore: 'Show {{n}} more · {{left}} left',
    filterUnknown: 'Not known yet ({{count}})', filterEmpty: 'No variety',
    filterRelax: 'Remove the most restrictive filter', filterClose: 'Close', filterMinimum: 'at least {{value}}/5',
    filterHeatMild: 'Mild', filterHeatMedium: 'Medium', filterHeatHot: 'Hot', filterHeatSuperhot: 'Superhot',
    filterTaste1: 'For the heat', filterTaste2: 'Fair', filterTaste3: 'Good',
    filterTaste4: 'Very good', filterTaste5: 'Exceptional',
    filterSizeSmall: 'Small · up to 50 cm', filterSizeMedium: 'Medium · up to 100 cm', filterSizeLarge: 'Large',
    filterSortTaste: 'Taste', filterSortHeat: 'Heat', filterSortEarliness: 'Earliness',
    filterSortEase: 'Ease', filterSortProductivity: 'Productivity', filterSortName: 'Name',
    filterHomeGreat: 'Very suitable', filterHomeGood: 'Suitable', filterHomeLimited: 'Possible, with caveats',
    filterHomeNo: 'Not here', filterHomeUnknown: 'We do not know',

    rankingsTitle: 'Rankings', rankingsLead: 'Standout varieties, one criterion at a time.',
    compareAdd: 'Compare', compareAdded: 'Added', compareBar: 'Compare ({count}) ›', compareReplace: 'Replace {name}?',
    compareTitle: 'Compare varieties', compareLead: 'The differences that matter, card by card.',
    seedInterested: 'I’m interested', seedOwned: 'I have the seeds', seedInterestedIcon: 'taste', seedOwnedIcon: 'package',
    seedAddedInterested: 'Added to your wishlist.', seedAddedOwned: 'Added to “I have the seeds”.', seedRemoved: 'Removed from My seeds.',
    seedSavedHere: 'Your wishlist and seeds are saved on this device.', seedViewList: 'View My seeds →', seedSaveError: 'Could not save. Try again.',
    familyTitle: 'Family resemblance: {name}', familyLead: 'Varieties attached to the same lineage.', familyLink: 'Family: {name} ›',
    rankingsSeeAll: 'See the rankings ›', rankingSparse: 'Only a few varieties are rated for now.',
    catalogueSeeAll: 'See all varieties ›', catalogueAllTitle: 'All varieties',
    catalogueAllBack: 'Back to the catalogue, with its filters and search',
    catalogueAllPrev: '‹ Previous varieties', catalogueAllNext: 'Next varieties ›',
    filterLoading: 'Loading all varieties…',
    rankingBackCatalogue: 'See the full catalogue ›', rankingEstimated: 'estimated', rankingGrade: 'grade {grade}',
    rankingPosition: 'No. {rank}',
    rankingBestTaste: 'Best taste', rankingBestTasteLead: 'Flavour first, ahead of heat.',
    rankingEarliest: 'Earliest varieties', rankingEarliestLead: 'The quickest to produce their first fruit.',
    rankingEasiest: 'Easiest varieties', rankingEasiestLead: 'The simplest varieties to start and succeed with.',
    rankingBestSmallPot: 'Best in small pots', rankingBestSmallPotLead: 'The varieties that cope best with limited volume.',
    rankingMostDecorative: 'Most ornamental', rankingMostDecorativeLead: 'Foliage, habit and fruit that catch the eye.',
    rankingBestMild: 'Best mild peppers', rankingBestMildLead: 'The tastiest among the milder heat levels.',
    rankingBestSuperhot: 'Best superhots', rankingBestSuperhotLead: 'Flavour even at the top of the heat scale.',

    doTitle: 'Do', dontTitle: 'Avoid', seeAlso: 'Read next',
    verdictWatch: 'To watch', verdictHarmless: 'Harmless', verdictUseful: 'Useful', lookalikesOpen: 'See the card',
    sizeMmRange: '{min} to {max} mm', sizeMmOne: '{min} mm',
    otherPages: 'Pages outside a path', inThisPath: 'In this path',
    previousPage: '‹ Previous', nextPage: 'Next ›', backToPath: 'Back to the path',
    stepOf: 'Step {n} of {m}', stepDone: 'Step {n} done', nextStep: 'Next step: {title}', nextStepSoon: 'Next step, coming soon: {title}', pathDone: 'Path complete!', learnMore: 'Learn more', goFurther: 'Go further', readingTime: '{n} min read', startPath: 'Start', resumePath: 'Resume at step {n}', stepRead: 'already read',

    glossary: 'Glossary', glossaryLead: 'Pepper words, explained once and for all.',

    homeTagline: 'The pepper companion: documented variety cards and a guide to get sowing.',
    varietiesLead: 'Taste, heat, size and time to the first fruit, variety by variety.',
    guideLead: 'Short pages to get started, one step at a time.',
    allCatalogue: 'The whole catalogue ›',
    homeStartSteps: 'See the {n} steps ›', homeEasyTitle: 'Easy to start with', homeEasyLead: 'The varieties rated easiest, in real photos.',
    homeGardenLead: 'Your plants, seeds and growing places, kept on this device.',
    notSoldTitle: 'Known, nowhere to buy them',
    notSold: 'Known, nowhere to buy it',
    specialtyOf: 'Specialty of {n}',
    f1Label: 'F1',

    aromaFruity: 'fruity', aromaFloral: 'floral', aromaSweet: 'sweet', aromaCitrus: 'citrus',
    aromaTropical: 'tropical', aromaSmoky: 'smoky', aromaVegetal: 'vegetal', aromaEarthy: 'earthy',
    aromaHerbal: 'herbal', aromaChocolate: 'chocolate', aromaCinnamon: 'cinnamon', aromaNutty: 'nutty',
    aromaBerry: 'berry', aromaApple: 'apple', aromaMelon: 'melon', aromaCucumber: 'cucumber',
    aromaRaisin: 'raisin', aromaTomato: 'tomato', aromaCumin: 'cumin', aromaHay: 'hay',

    identity: 'Identity', scoresPlant: 'The pepper', scoresCulture: 'Growing', numbers: 'In numbers',
    plant: 'The plant', fruit: 'The fruit', growing: 'Growing conditions', resistance: 'What can it take?',
    realWorld: 'Tested for real', strengths: 'Strengths', weaknesses: 'Weaknesses', tips: 'Tips',
    formsAndRelated: 'Forms and relatives', suppliers: 'Where to find seeds',
    unavailable: 'Why no seeds?', whatWeKnow: 'What we know',

    details: 'Details ›', sourcesLink: 'Sources ›', sources: 'Sources', supports: 'Supports', vendorQuotes: 'What sellers say, word for word',

    species: 'Species', speciesOther: 'Species not specified', origin: 'Origin', mapLink: 'map',
    createdBy: 'Bred by', highlight: 'Special feature', nameOrigin: 'Where the name comes from',
    tierCommon: 'Common', tierSpecialty: 'Specialty', tierRare: 'Rare', tierUnavailable: 'Not for sale',
    supplierCountOne: '1 seed seller', supplierCountMany: '{n} seed sellers', noSupplier: 'no seeds on the market',
    stability: 'Stability', stabilityStable: 'Fixed population, comes true from seed',
    stabilityF1: 'F1 hybrid, does not come true from seed', stabilitySelection: 'Selection under way',
    stabilityUnstable: 'Unstable, the sellers say so', stabilityLandrace: 'Landrace, variable by nature',
    stabilityUnknown: 'Stability unknown', generation: 'Stated generation',
    proprietary: 'A seed house’s own variety', otherNames: 'Other names', family: 'Family', formsLabel: 'Forms',
    selfFertile: 'Self-fertile', allogamy: 'Can cross-pollinate', selfIncompatible: 'Self-incompatible',
    yes: 'yes', no: 'no',

    outOf: '/5', whyTheseScores: 'Why these scores', preciseNumbers: 'Precise figures',
    gradeLabel: 'grade', scoville: 'Scoville', vendorFigures: 'Seller figures',
    basisMeasured: 'measured', basisVendor: 'seller’s figure', basisEstimated: 'estimated',
    estimated: 'estimated', observed: 'observed', observations: 'Observations',

    height: 'Height', maturation: 'Time to fruit', potMin: 'Minimum pot', potRecommended: 'Recommended pot',
    afterTransplant: 'after transplanting', afterSowing: 'after sowing', forProducing: 'to bear fruit',
    daysUnit: 'days', daysShort: 'd',

    width: 'Width', habit: 'Habit', perennial: 'Lives several years', acceptsPruning: 'Takes pruning',
    pruningHigh: 'well', pruningMedium: 'moderately', pruningLow: 'poorly',

    color: 'Colour', size: 'Size', shape: 'Shape', aromas: 'Aromas', burn: 'Burn', uses: 'Uses',
    burnFast: 'Fast', burnSlow: 'Slow', burnShort: 'short', burnLong: 'long',
    colorRed: 'red', colorOrange: 'orange', colorYellow: 'yellow', colorGreen: 'green', colorPurple: 'purple',
    colorChocolate: 'chocolate', colorWhite: 'white', colorPeach: 'peach', colorBlack: 'black',

    light: 'Light', heat: 'Heat', coolNights: 'Cool nights', shortSummer: 'Short summer',
    water: 'Water', seeds: 'Seeds',
    lightLow: 'Low', lightMedium: 'Medium', lightHigh: 'High', lightVeryHigh: 'Very high',
    ppfdMin: '≥ {n} PPFD', nightMin: '≥ {n} °C at night', dayMax: 'up to {n} °C',
    heatHigh: 'loves it', heatMedium: 'loves it', heatLow: 'suffers from it',
    coolNightsHigh: 'copes', coolNightsMedium: 'moderately', coolNightsLow: 'no',
    shortSummerHigh: 'suited', shortSummerMedium: 'borderline', shortSummerLow: 'poorly suited',
    droughtHigh: 'Stands drought', droughtMedium: 'Moderate watering', droughtLow: 'Regular watering',
    seedsStable: 'comes true from seed', seedsF1: 'does not come true from seed', seedsSelection: 'selection under way',
    seedsUnstable: 'varies from batch to batch', seedsLandrace: 'reseeds, but varies', seedsUnknown: 'stability unknown',

    heatwave: 'Heatwave', drought: 'Lack of water', frost: 'Frost',
    resistHigh: 'well', resistMedium: 'fairly', resistLow: 'poorly',
    frostNone: 'no', frostLight: 'one light night', frostModerate: 'brief frost', frostHardy: 'regrows from the base',
    windowProduction: 'Behind a window, no LED', compactPruning: 'Kept low by pruning',
    heightHeld: 'held at {n} cm', fruitAfterPruning: 'fruit on the regrowth', noFruitAfterPruning: 'no fruit on the regrowth',
    minObserved: 'survives {n} °C', regrowthFromBase: 'regrows from the crown',
    winterEvidenceFlowering: 'flowers in winter', winterEvidenceNewFruitSet: 'sets fruit in winter',
    winterEvidenceFruitGrowth: 'fruit swells in winter', winterEvidenceFruitMaturation: 'ripens in winter',
    winterEvidenceFullCycle: 'full cycle in winter', winterEvidenceNone: 'nothing in winter',

    alsoIn: 'Also comes in', compareWith: 'Compare with',
    reasonPatented: 'patented', reasonNoVendor: 'seeds not released', reasonPrivateLine: 'private line',
    reasonDuplicate: 'another name for an existing card', noCard: 'no card yet',

    sortedForEurope: 'Sorted for Europe',
    roleBreeder: 'breeder', roleProducer: 'grower', roleReseller: 'reseller',
    shipsTo: 'ships to {x}', shipsWorldwide: 'ships worldwide', shipsEurope: 'ships within the EU',
    shipsToYou: 'ships to you', shipsDomestic: 'ships within its own country', shipsUnknown: 'shipping zone not stated',
    bestsellerRank: 'no. {n} of its sales', plantsOnly: 'plants only',
    moreSuppliers: 'and {n} more ›', allSuppliers: 'All seed sellers', seenOn: 'read on',
    tierRuleText: 'Common = at least {n} counted seed sellers (growers and resellers with their own catalogue); marketplaces never count.',

    shortCardWhy: 'Why this record is short:', shortCardOneSupplier: 'only one seed seller found',
    shortCardNoIndependentSource: 'no independent source found', shortCardRecentSelection: 'recent selection',
    brandLine: 'GROW · TASTE · EXPLORE', contactInvite: 'Growing it? Tell us what you saw',
    contactInviteInfoOnly: 'Do you know something we don’t?', contactEmail: 'bonjour@brindilo.com',

    // — Visual guide: "What goes in the pot" —
    thingsTitle: 'What goes in the pot',
    thingsLead: 'What you mix into the soil, what you add to it, and what you put there to protect it.',
    thingUseAerate: 'Aerate', thingUseRetain: 'Hold water', thingUseFeed: 'Feed', thingUseTopdress: 'Feed from the top',
    thingUseCorrectPh: 'Correct the pH', thingUseProtect: 'Protect',
    mediumPottingMix: 'Potting mix', mediumCoco: 'Coco', mediumLivingSoil: 'Living soil', mediumHydro: 'Hydro', mediumGround: 'In the ground',
    thingsEmpty: 'No card for these choices', thingsShowAll: 'Show all',
    thingWhatFor: 'What it is for', thingWhichMedium: 'In which medium', thingLimit: 'Limit', allMedia: 'All media',
    compareThings: 'Compare with', thingSafety: 'Safety', thingMeasures: 'Measured values',
    thingActsOn: 'Acts on', thingConditions: 'Conditions', thingsCount: '{n} cards', thingsCountOne: '1 card', thingsBack: 'What goes in the pot',

    // — Visual guide: "Garden critters" —
    beastsTitle: 'Garden critters',
    beastsLead: 'The ones you meet near your plants: which to watch, which to leave, which to help.',
    beastsBack: 'Garden critters', beastRecognize: 'How to recognise it', beastWhere: 'Where to find it', beastAction: 'What to do',
    beastLookalikes: 'Looks like it', beastProducts: 'Products against it', beastLimits: 'Limits of identification',
    beastRelated: 'Related critters', beastLatinName: 'Latin name', beastRole: 'Its role',

    // — Visual guide: five-button home and "Explore" —
    guideActionPath: 'Follow a path', guideActionProblem: 'My plant has a problem', guideActionSearch: 'Search',
    guideActionExplore: 'Explore', guideActionChoose: 'Which pepper to choose?',
    guidePathsTitle: 'Follow a path', guidePathsLead: 'A series of short pages, in order.',
    exploreTitle: 'Explore', exploreLead: 'Five families, each with its chapters.',
    doctorTitle: 'What do you see?', doctorLead: 'Pick what looks most like your plant.',
    familyStart: 'Getting started', familyGrow: 'Growing', familyCare: 'Caring', familyHarvest: 'Harvesting', familyUnderstand: 'Understanding',
    chapterDemarrer: 'Starting and planning', chapterSemer: 'Sowing and starting seedlings', chapterInstaller: 'Setting up and equipping',
    chapterClimat: 'Light, temperature and climate', chapterArroser: 'Watering', chapterNourrir: 'Feeding',
    chapterTerreauCoco: 'Potting mix and coco', chapterSolVivantPleineTerre: 'Living soil and open ground', chapterHydroAquaponie: 'Hydroponics and aquaponics',
    chapterConduire: 'Training the plant and ripening the fruit', chapterProbleme: 'My plant has a problem', chapterBetes: 'Garden critters',
    chapterRecolterCuisiner: 'Harvesting, storing and cooking', chapterComprendrePiment: 'Understanding the pepper',
    chapterVieInvisible: 'The invisible life of the soil', chapterGraines: 'Seeds, cuttings and crosses',
    forYou: 'for you', inPreparation: 'In preparation', methodAndGlossary: 'Method and glossary',
    guideImagesGenerated: 'Generated images',
    guideSuggestionGnats: 'For your potted plants indoors: gnats above the potting mix?',
    guideSuggestionPottingMix: 'For your place with potting mix: what goes in the pot',
    guideSuggestionCoco: 'For your place with coco: what goes in the pot',
    guideSuggestionLivingSoil: 'For your place with living soil: what goes in the pot',
    guideSuggestionHydro: 'For your place with hydro: what goes in the pot',
    guideSuggestionGround: 'For your place in the ground: what goes in the pot',

    toc: 'Contents',
    imageCredit: 'Image', licensePublicDomain: 'Public domain', licenseGenerated: 'Generated',
  },
} as const satisfies Record<'fr' | 'en', Record<string, string>>;

export type UiKey = keyof (typeof ui)['fr'];
export const t = (lang: Lang) => (key: UiKey): string => (ui as Record<string, Record<string, string>>)[lang]?.[key] ?? ui.fr[key];
