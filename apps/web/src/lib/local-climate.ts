export type LocalClimate = {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  zone?: string;
  station: string;
  source: string;
  months: {tn: number | null; tm: number | null}[];
  lastFrost: number | null;
  firstFrost: number | null;
  frostBasis: 'measured' | 'estimated' | 'unknown';
  frostDays: number | null;
  degreeDays: number | null;
  degreeDaysEstimated: boolean;
};
