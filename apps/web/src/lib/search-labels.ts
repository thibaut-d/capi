// Les libellés du champ de recherche (spec catalogue § 3), assemblés depuis `i18n/ui.ts` : l'îlot
// `SearchBox` ne connaît aucune chaîne, il reçoit tout ici (AGENTS.md § 7, aucune chaîne en dur).
import type { SearchBoxLabels } from '../app/islands/SearchBox';
import type { UiKey } from '../i18n/ui';

type Translate = (key: UiKey) => string;

export const searchLabels = (T: Translate): SearchBoxLabels => ({
  placeholder: T('searchPlaceholder'),
  scopeAll: T('searchScopeAll'),
  scopeVarieties: T('varieties'),
  scopeGuide: T('guide'),
  notInCatalogue: T('searchNotInCatalogue'),
  closestIntro: T('searchClosestIntro'),
  infoOnly: T('notSold'),
  noGuideResults: T('searchNoGuideResults'),
  seeAllVarieties: T('searchSeeAll'),
  seeAllGuide: T('searchSeeAll'),
  seeInGuide: T('searchSeeInGuide'),
  seeInVarieties: T('searchSeeInVarieties'),
  loading: T('loading'),
});
