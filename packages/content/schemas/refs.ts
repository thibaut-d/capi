import { z } from 'zod';
import { grade, score } from './common';

// packages/content/refs/climate/cities.json — index léger des villes de référence,
// généré par tools/refs depuis docs/content/climate-reference-cities.csv (tools/refs/src/build-refs.ts).
export const referenceCitySchema = z.object({
  name: z.string(),
  country: z.string(),
  zone: z.string(),
  lat: z.number().nullable(),
  alt: z.number().nullable(),
  tnWarm: z.number().nullable(),
  tnCold: z.number().nullable(),
  gdd: z.number().nullable(),
  gddDaily: z.number().nullable(),
  frostFreeDays: z.number().nullable(),
  cases: z.string(),
  modifiers: z.array(z.string()),
  hemisphere: z.string(),
});
export type ReferenceCity = z.infer<typeof referenceCitySchema>;

// packages/content/refs/climate/{fr,de,uk,ca,ghcn}.json — normales 1991-2020 par ville, copiées depuis
// docs/content/climate-normals-{fr,de,uk,ca,ghcn}.json, produits par tools/refs (src/climate/normals-cli.ts :
// sources Météo-France, DWD et ECCC quotidiennes, cœur src/climate/normals.ts::normals() ; Met Office
// mensuelle, cœur normals-monthly.ts::normalsFromMonthly() ; normals-ghcn.ts : filet mondial GHCN-Daily
// (NOAA), plusieurs pays dans un même fichier, `country` = code pays du CSV). En résolution mensuelle
// (`resolution: 'monthly'`), ce que seul le quotidien permet est null : GDD quotidien, dates de gelées, jours sans gel.
// En résolution synoptique (`resolution: 'synoptic'`, ghcn.json seulement : TAVG quotidien complet, TMIN/TMAX sur
// les jours observés — normals-synoptic.ts), les GDD quotidiens sont calculés sur TAVG mais rien de ce qui compte des
// jours de TMIN n'est mesuré : jours de gel, dates de gelées, jours sans gel sont null ; la pluie (rr mensuel, rrYear,
// rrWarmHalf, dryMonths) est null quand PRCP n'est pas complet.
const monthlyEntrySchema = z.object({
  tn: z.number().nullable(),
  tx: z.number().nullable(),
  tm: z.number().nullable(),
  rr: z.number().nullable(),
});

const climateCityMissingSchema = z.looseObject({
  name: z.string(),
  missing: z.literal(true),
});

export const climateCityNormalsSchema = z.object({
  name: z.string(),
  country: z.string().optional(),
  dept: z.string().optional(),
  station: z.string(),
  id: z.string(),
  lat: z.number(),
  lon: z.number(),
  alt: z.number(),
  years: z.number(),
  resolution: z.enum(['daily', 'monthly', 'synoptic']).optional(),
  monthly: z.array(monthlyEntrySchema).length(12),
  tnWarm: z.number(),
  warmMonth: z.string(),
  txWarm: z.number(),
  tnCold: z.number(),
  coldMonth: z.string(),
  monthsTn12: z.number(),
  monthsTn18: z.number(),
  // Grandeurs quotidiennes : null seulement en résolution mensuelle (uk.json), jamais dans fr/de/ca.
  gddSummerDaily: z.number().nullable(),
  gddYearDaily: z.number().nullable(),
  gddSummerMonthly: z.number(),
  // Gel : null seulement en résolution synoptique (TMIN un jour sur deux rate la moitié des gelées).
  frostDays: z.number().nullable(),
  lastSpringFrost: z.string().nullable(),
  firstAutumnFrost: z.string().nullable(),
  frostFreeDays: z.number().nullable(),
  yearsWithoutSpringFrost: z.number().nullable(),
  // Pluie : null seulement en résolution synoptique quand PRCP n'est pas complet.
  rrYear: z.number().nullable(),
  rrWarmHalf: z.number().nullable().optional(),
  dryMonths: z.number().nullable(),
  distanceKm: z.number().optional(),
  source: z.string(),
  note: z.string().optional(),
});
export type ClimateCityNormals = z.infer<typeof climateCityNormalsSchema>;

const frostMonths = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

/** Convertit la date civile des normales en jour de l’année, hors année bissextile. */
export function referenceFrostDay(date: string | null | undefined): number | null {
  if (!date) return null;
  const [day, month] = date.split(' ');
  const index = frostMonths.indexOf(month ?? '');
  const number = Number(day);
  if (index < 0 || !Number.isInteger(number) || number < 1 || number > new Date(Date.UTC(2021, index + 1, 0)).getUTCDate()) {
    throw new Error(`Date de gel illisible : « ${date} »`);
  }
  return Math.round((Date.UTC(2021, index, number) - Date.UTC(2021, 0, 1)) / 86_400_000) + 1;
}

const climateCitySchema = z.union([climateCityMissingSchema, climateCityNormalsSchema]);

export const climateNormalsSchema = z.object({
  _about: z.string(),
  generated: z.string(),
  cities: z.array(climateCitySchema),
});
export type ClimateNormals = z.infer<typeof climateNormalsSchema>;

export const climateGuideZoneSchema = z.object({
  name: z.string(),
  country: z.string().nullish(),
  zone: z.string(),
});

// packages/content/refs/climate/engine.json — le climat d'une ville tel que le moteur le lit (spec
// moteur § 5.2), construit par tools/refs depuis les normales. Même forme que `ClimateCity` du domaine.
const month12 = z.array(z.number()).length(12);
export const engineCitySchema = z.object({
  name: z.string(), country: z.string(), lat: z.number(), lon: z.number(), alt: z.number(), south: z.boolean(),
  tn: month12, tm: month12,
  lastFrost: z.number().int().min(1).max(365).nullable(), firstFrost: z.number().int().min(1).max(365).nullable(),
  frostBasis: z.enum(['measured', 'estimated', 'none']),
});
export type EngineCity = z.infer<typeof engineCitySchema>;

// packages/content/refs/breeders-geography.json — obtenteurs, semenciers et institutions avec le
// lieu où ils sélectionnent (docs/content/breeders-geography.json, notes dans
// breeders-geography-notes.md). `zone` = zone Capi 1-14 de la ville de référence `refCity`
// (refs/climate/cities.json). Objets stricts : une clé inconnue est une erreur, pas du bruit.
export const selectionEnvironment = z.enum(['field', 'tunnel', 'greenhouse', 'indoor', 'mixed', 'unknown']);
export const breederType = z.enum(['breeder', 'breeder-seed', 'grower', 'seed', 'nursery', 'institution']);
export const breederSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  type: breederType,
  place: z.string(),
  refCity: z.string(),
  zone: z.number().int().min(1).max(14),
  environment: selectionEnvironment,
  varieties: z.array(z.string()),
  verified: z.string(),
  source: z.string(),
  note: z.string().optional(),
});
export type Breeder = z.infer<typeof breederSchema>;
export const breedersGeographySchema = z.strictObject({
  _about: z.string(),
  _environments: z.record(selectionEnvironment, z.string()),
  breeders: z.array(breederSchema),
});
export type BreedersGeography = z.infer<typeof breedersGeographySchema>;

// packages/content/refs/variety-selected-at.json — pré-remplissage de identity.selectedAt par
// slug (docs/content/variety-selected-at.json) : « breeder » renvoie à breeders-geography.json,
// « terroir » à une ville de référence (zone obligatoire), « unknown » s'affiche « non documenté »
// même si une déduction non sourcée est notée (place/refCity restent optionnels).
export const selectionConfidence = z.enum(['breeder', 'terroir', 'unknown']);
export const varietySelectedAtSchema = z.strictObject({
  slug: z.string(),
  confidence: selectionConfidence,
  breederId: z.string().optional(),
  place: z.string().optional(),
  refCity: z.string().optional(),
  zone: z.number().int().min(1).max(14).optional(),
  environment: selectionEnvironment.optional(),
  note: z.string().optional(),
});
export type VarietySelectedAt = z.infer<typeof varietySelectedAtSchema>;
export const varietySelectedAtFileSchema = z.strictObject({
  _about: z.string(),
  entries: z.array(varietySelectedAtSchema),
});
export type VarietySelectedAtFile = z.infer<typeof varietySelectedAtFileSchema>;

// packages/content/refs/scores/<axe>.json — les notes d'un axe, générées par un script depuis son
// fichier de preuves (docs/content/<axe>-scores.json, structure v4 § 3.1 et § 4.7) et recopiées ici
// par `pnpm build:refs`. La fiche ne fait que recopier l'entrée de son identifiant : le validateur
// refuse toute divergence. `score` et `label` sont null quand l'axe ne note pas (grade E : « non
// noté », jamais un 3 par défaut).
// Objet permissif : chaque axe ajoute ses champs propres (`tilde`, `potL`, `days`, `signals`…) qui
// ne concernent que son script ; seuls les champs communs sont exigés ici.
export const axisScoreSchema = z.looseObject({
  cultivarId: z.string(),
  score: score.nullable(),
  label: z.string().nullable(),
  why: z.string(),
  grade,
  caveat: z.string().nullable(),
  estimated: z.boolean(),
});
export type AxisScore = z.infer<typeof axisScoreSchema>;
export const scoresFileSchema = z.looseObject({
  // Nom de l'axe dans les notes de l'axe (« TASTE_REPUTATION »), sa source, sa date et son script.
  axis: z.string(),
  generatedFrom: z.string(),
  generatedOn: z.string(),
  generator: z.string(),
  rule: z.string(),
  scores: z.array(axisScoreSchema),
});
export type ScoresFile = z.infer<typeof scoresFileSchema>;
