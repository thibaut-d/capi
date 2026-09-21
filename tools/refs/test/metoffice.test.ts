import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { parseStationFile, stationUrl } from '../src/climate/sources/metoffice';

const fixture = readFileSync(new URL('./fixtures/metoffice-oxforddata.txt', import.meta.url), 'utf8');

describe('stationUrl', () => {
  it('slug -> fichier <slug>data.txt du dossier stationdata', () => {
    expect(stationUrl('oxford')).toBe('https://www.metoffice.gov.uk/pub/data/weather/uk/climate/stationdata/oxforddata.txt');
  });
});

describe('parseStationFile (Met Office)', () => {
  const st = parseStationFile(fixture);
  it('nom et position de l’en-tête (Lat, Lon, altitude en mètres)', () => {
    expect(st).toMatchObject({ name: 'Oxford', lat: 51.761, lon: -1.262, alt: 63 });
  });
  it('une entrée par ligne yyyy mm ; les lignes d’en-tête et « Site closed » sont ignorées', () => {
    expect(st.months).toHaveLength(18);
    expect(st.months[0]).toEqual({ y: 1990, m: 12, tmax: 6.9, tmin: 1.7, af: 10, rain: 56.3 });
    expect(st.months[7]).toEqual({ y: 2001, m: 7, tmax: 23.4, tmin: 13.4, af: 0, rain: 57.2 });
  });
  it('« * » (estimé) : la valeur est gardée ; « --- » -> null ; « Provisional » et « # » n’empêchent rien', () => {
    expect(st.months.find((x) => x.y === 2008 && x.m === 4)).toEqual({ y: 2008, m: 4, tmax: 13.1, tmin: 4.7, af: 3, rain: 46.9 });
    expect(st.months.find((x) => x.y === 2005 && x.m === 9)).toEqual({ y: 2005, m: 9, tmax: null, tmin: null, af: null, rain: null });
    expect(st.months.find((x) => x.y === 2026 && x.m === 8)).toEqual({ y: 2026, m: 8, tmax: 26.5, tmin: 14.3, af: 0, rain: 28.4 });
    expect(st.months.find((x) => x.y === 2010 && x.m === 12)).toMatchObject({ tmin: -2.2, af: 25 });
  });
  it('changement de site : la position retenue est la dernière de l’en-tête ; nom avant « / » ; « 41m amsl » sans virgule', () => {
    const whitby = ['Whitby Coastguard / Whitby(from 2000 and $sunshine)', 'Location until Dec 1999 490400E 511400N 60m amsl ', '& from 2000 489100E 510400N, Lat 54.481 Lon -0.624 41m amsl', '   yyyy  mm   tmax    tmin      af    rain     sun', '   2000   1    8.1     2.9       1    43.5    71.6all data from Whitby'].join('\n');
    expect(parseStationFile(whitby)).toEqual({ name: 'Whitby Coastguard', lat: 54.481, lon: -0.624, alt: 41, months: [{ y: 2000, m: 1, tmax: 8.1, tmin: 2.9, af: 1, rain: 43.5 }] });
    const nairn = ['Nairn   there is a site change in 1998', 'Location before 1998 286900E 856800N 8m amsl  ', 'after 1998 291200E 857300N, Lat 57.593 Lon -3.821, 23 m amsl'].join('\n');
    expect(parseStationFile(nairn)).toMatchObject({ name: 'Nairn', lat: 57.593, lon: -3.821, alt: 23, months: [] });
  });
  it('en-tête sans position -> erreur', () => {
    expect(() => parseStationFile('Nulle part\nLocation: 450900E 207200N\n   2001   1    6.4     1.2      13    57.4    83.3\n')).toThrow(/Nulle part/);
  });
});
