import { z } from 'zod';

// packages/content/refs/climate/cities.json — index léger des villes de référence,
// généré par tools/refs depuis docs/content/climate-reference-cities.csv (tools/refs/src/climate/build.ts).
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

// packages/content/refs/climate/{fr,de}.json — normales 1991-2020 par ville, copiées depuis
// docs/content/climate-normals-{fr,de}.json (scripts/meteofrance-normals.mjs, scripts/dwd-normals.mjs
// via scripts/lib/climate-normals.mjs::normals()).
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

const climateCityNormalsSchema = z.object({
  name: z.string(),
  dept: z.string().optional(),
  station: z.string(),
  id: z.string(),
  lat: z.number(),
  lon: z.number(),
  alt: z.number(),
  years: z.number(),
  monthly: z.array(monthlyEntrySchema).length(12),
  tnWarm: z.number(),
  warmMonth: z.string(),
  txWarm: z.number(),
  tnCold: z.number(),
  coldMonth: z.string(),
  monthsTn12: z.number(),
  monthsTn18: z.number(),
  gddSummerDaily: z.number(),
  gddYearDaily: z.number(),
  gddSummerMonthly: z.number(),
  frostDays: z.number(),
  lastSpringFrost: z.string().nullable(),
  firstAutumnFrost: z.string().nullable(),
  frostFreeDays: z.number().nullable(),
  yearsWithoutSpringFrost: z.number(),
  rrYear: z.number(),
  rrAprSep: z.number().optional(),
  rrWarmHalf: z.number().optional(),
  dryMonths: z.number(),
  distanceKm: z.number().optional(),
  source: z.string(),
  note: z.string().optional(),
});

const climateCitySchema = z.union([climateCityMissingSchema, climateCityNormalsSchema]);

export const climateNormalsSchema = z.object({
  _about: z.string(),
  generated: z.string(),
  cities: z.array(climateCitySchema),
});
export type ClimateNormals = z.infer<typeof climateNormalsSchema>;
