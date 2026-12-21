export {
  setupSchema,
  LOCATION_KINDS,
  ENVIRONMENT_KINDS,
  LIGHT_KINDS,
  CONTAINER_KINDS,
  UNBOUNDED_ENVIRONMENTS,
} from './setup/schema';
export type { Setup } from './setup/schema';

export { openEnum, isKnown } from './setup/openEnum';
export type { Open } from './setup/openEnum';

export { toVarietyCard } from './card/variety-card';
export { splitQuotes, withoutQuotes, type Quote, type SplitText } from './text/quotes';
export type { CardScore, CardText, VarietyCard, VarietyCardInput, VarietyCardOptions } from './card/variety-card';

export { usablePlantHeightCm, checkHeight } from './recommend/height';
export type {
  Check, CheckStatus, Criterion, Basis, Verdict, Need, Needs, Mean, Means, EngineConfig,
  VarietyHeightTraits, Derived,
} from './recommend/types';
export { MEANS } from './recommend/types';
export { deriveNeeds } from './recommend/needs';
export type { NeedsInput } from './recommend/needs';
export * from './recommend/climate';
export { shelterEffect, seasonWindow, seasonNeedGdd, checkSeason, checkHeat, judgeOutdoor } from './recommend/outdoor';
export type { Window, OutdoorJudgement } from './recommend/outdoor';
export { verdictOf, VERDICT_RANK } from './recommend/verdict';
export { usesWindow, setupLightLevel, checkRootVolume, checkLight, judgeSetup } from './recommend/indoor';
export { isLamp } from './setup/schema';
export { calendarFor, reminderCalendar, toFortnight } from './recommend/calendar';
export type { Calendar, Fortnight } from './recommend/calendar';
export { profileSchema, HEAT_BANDS } from './profile/schema';
export type { Profile, HeatBand, ProfileRepo } from './profile/schema';
export { heatBandOf, rankForProfile } from './recommend/rank';
export type { RankInput, Ranked } from './recommend/rank';

export { setupRecordSchema } from './repo/setupRepo';
export type { SetupRepo, SetupRecord } from './repo/setupRepo';

export { normalizeName, editDistance, searchVarieties } from './catalogue/search';
export type { SearchEntry, SearchHit } from './catalogue/search';
export { filterCatalogue, filtersToQuery, queryToFilters, sizeOf, sortCatalogue } from './catalogue/filter';
export type { CatalogueFilters, CatalogueItem, Level, SortKey } from './catalogue/filter';
export { rankCatalogue } from './catalogue/rankings';
export type { RankedRow, Ranking, RankingItem } from './catalogue/rankings';
export { compareBadges } from './catalogue/compare';
export type { Badge, BadgeKind } from './catalogue/compare';

export {
  seedSchema,
  plantSchema,
  phaseSchema,
  eventSchema,
  photoSchema,
  slotSchema,
  candidateSchema,
  PLANT_END_REASONS,
  PHASE_KINDS,
  EVENT_KINDS,
} from './garden/schema';
export type { Seed, Plant, Phase, GardenEvent, Photo, Slot, Candidate } from './garden/schema';
export { plantAgeDays, reminderLine, slotState, splitSowing, timelineOf } from './garden/logic';
export type { GardenCalendar, Reminder, SlotState } from './garden/logic';
export type { PhotoRepo, SeedRepo, PlantRepo, SlotRepo } from './repo/gardenRepo';

export { filterThings, THING_USES, GROWING_MEDIA } from './guide/things';
export type { ThingCard, ThingFilter, ThingUse, GrowingMedium } from './guide/things';
export { GUIDE_FAMILIES, CHAPTER_IDS, FAMILY_IDS } from './guide/families';
export type { ChapterId, FamilyId, GuideFamily } from './guide/families';
export { guideSuggestion } from './guide/suggest';
export { CHAPTER_FOR_MEDIUM, chaptersForMedia, orderChaptersForMedia, setupsMedia } from './guide/media';
export type { OrderedChapter } from './guide/media';
export type { GuideSuggestion } from './guide/suggest';

export { suggestedPaths } from './guide/paths';

export { setupForSlot } from './recommend/indoor';
export { setupDifferences } from './setup/compare';
export { compareLimit, excessOverLimit } from './setup/limits';
