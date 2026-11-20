// Tous les mots visibles de l'îlot de filtres viennent du dictionnaire des pages statiques.
import type { CatalogueFilterLabels } from '../app/islands/CatalogueFilters';
import type { UiKey } from '../i18n/ui';

type Translate = (key: UiKey) => string;

export const catalogueFilterLabels = (T: Translate): CatalogueFilterLabels => ({
  heat: T('filterHeat'), taste: T('filterTaste'), size: T('filterSize'), colors: T('filterColors'),
  more: T('filterMore'), pepper: T('filterPepper'), culture: T('filterCulture'), aromas: T('filterAromas'),
  decorative: T('filterDecorative'), earliness: T('filterEarliness'), ease: T('filterEase'),
  productivity: T('filterProductivity'), smallContainer: T('filterSmallContainer'), cold: T('filterCold'),
  heatTolerance: T('filterHeatTolerance'), shortSeason: T('filterShortSeason'), homeOnly: T('filterHomeOnly'),
  sort: T('filterSort'), results: T('filterResults'), resultsOne: T('filterResultsOne'), loading: T('filterLoading'), unknown: T('filterUnknown'), empty: T('filterEmpty'),
  relax: T('filterRelax'), showMore: T('showMore'), close: T('filterClose'), minimum: T('filterMinimum'),
  heatBands: {
    mild: T('filterHeatMild'), medium: T('filterHeatMedium'), hot: T('filterHeatHot'), superhot: T('filterHeatSuperhot'),
  },
  tastes: {
    1: T('filterTaste1'), 2: T('filterTaste2'), 3: T('filterTaste3'), 4: T('filterTaste4'), 5: T('filterTaste5'),
  },
  sizes: { small: T('filterSizeSmall'), medium: T('filterSizeMedium'), large: T('filterSizeLarge') },
  colorNames: {
    red: T('colorRed'), orange: T('colorOrange'), yellow: T('colorYellow'), green: T('colorGreen'),
    purple: T('colorPurple'), chocolate: T('colorChocolate'), white: T('colorWhite'), peach: T('colorPeach'), black: T('colorBlack'),
  },
  aromaNames: {
    fruity: T('aromaFruity'), floral: T('aromaFloral'), sweet: T('aromaSweet'), citrus: T('aromaCitrus'),
    tropical: T('aromaTropical'), smoky: T('aromaSmoky'), vegetal: T('aromaVegetal'), earthy: T('aromaEarthy'),
    herbal: T('aromaHerbal'), chocolate: T('aromaChocolate'), cinnamon: T('aromaCinnamon'), nutty: T('aromaNutty'),
    berry: T('aromaBerry'), apple: T('aromaApple'), melon: T('aromaMelon'), cucumber: T('aromaCucumber'),
    raisin: T('aromaRaisin'), tomato: T('aromaTomato'), cumin: T('aromaCumin'), hay: T('aromaHay'),
  },
  sorts: {
    taste: T('filterSortTaste'), heat: T('filterSortHeat'), earliness: T('filterSortEarliness'),
    ease: T('filterSortEase'), productivity: T('filterSortProductivity'), name: T('filterSortName'),
  },
  home: {
    great: T('filterHomeGreat'), good: T('filterHomeGood'), limited: T('filterHomeLimited'),
    no: T('filterHomeNo'), unknown: T('filterHomeUnknown'),
  },
});
