// Vingt requêtes réelles (plan catalogue, tâche 1 étape 4 ; spec § 9) : dix noms vendeurs tels
// qu'écrits dans docs/content/seed-catalogues.json (pour dix lignées à alias), cinq fautes de
// frappe réelles, cinq synonymes déclarés dans docs/content/variety-ids.json. Les entrées couvrent
// **toutes** les lignées connues du référentiel, pas seulement les neuf fiches déjà publiées dans
// packages/content/varieties/ — une fiche publiée fait foi sur ses propres noms et alias.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { searchVarieties, type SearchEntry } from '@capi/domain';
import { loadContent } from '../src/node';

type VarietyIdsFile = { ids: Record<string, { name: string; aliases: string[] }> };

function buildEntries(): SearchEntry[] {
  const byId = new Map<string, SearchEntry>();
  for (const v of loadContent().varieties) {
    byId.set(v.id, {
      id: v.id,
      kind: v.kind === 'infoOnly' ? 'infoOnly' : 'variety',
      names: [v.name.fr, ...(v.name.en && v.name.en !== v.name.fr ? [v.name.en] : [])],
      aliases: v.aliases,
      forms: v.forms.map((f) => f.name),
      taste: v.scores?.taste?.score,
    });
  }
  const raw = JSON.parse(readFileSync(new URL('../../../docs/content/variety-ids.json', import.meta.url), 'utf8')) as VarietyIdsFile;
  for (const [id, entry] of Object.entries(raw.ids)) {
    if (byId.has(id)) continue; // la fiche publiée fait foi ; variety-ids.json couvre le reste des lignées.
    byId.set(id, { id, kind: 'variety', names: [entry.name], aliases: entry.aliases, forms: [] });
  }
  return [...byId.values()];
}

const entries = buildEntries();
const topId = (q: string) => searchVarieties(entries, q).hits[0]?.id;

describe('formes et lignées du relevé allemand et autrichien', () => {
  it.each([
    ['Cubo Yellow', 'cubo'],
    ['Quadrato d’Asti Giallo', 'quadrato-asti'],
    ['Jalapeno Ruben', 'jalapeno-ruben'],
    ['Jalapeno M', 'jalapeno-m'],
    ['Thunder Cacho Brown', 'thunder-cacho-brown'],
    ['Thunder Mountain Longhorn Chocolate', 'thunder-mountain-longhorn'],
  ])('« %s » mène à la fiche %s', (query, expected) => {
    expect(topId(query)).toBe(expected);
  });
});

describe('vingt requêtes réelles (spec catalogue § 9)', () => {
  it.each([
    ['Habanero Orange', 'habanero-orange'],
    ['Bolivian Rainbow', 'bolivian-rainbow'],
    ['Black Pearl', 'black-pearl'],
    ['Charapita', 'aji-charapita'],
    ['Bishops Crown', 'bishops-crown'],
    ['Starfish', 'starfish'],
    ['Lemon Drop', 'lemon-drop-aji-limon'],
    ['Sugar Rush Amarillo', 'sugar-rush-amarillo'],
    ['7 Pot Primo', '7-pot-primo'],
    ['Thai Hot', 'thai-hot'],
  ])('nom vendeur « %s » trouve %s', (q, expected) => {
    expect(topId(q)).toBe(expected);
  });

  it.each([
    ['carolina reeper', 'carolina-reaper'],
    ['charapitta', 'aji-charapita'],
    ['blak pearl', 'black-pearl'],
    ['scoth bonnet', 'scotch-bonnet'],
    ['sugar rash amarillo', 'sugar-rush-amarillo'],
  ])('faute de frappe « %s » trouve %s', (q, expected) => {
    expect(topId(q)).toBe(expected);
  });

  it.each([
    ['HP22B', 'carolina-reaper'],
    ["Bishop's Hat", 'bishops-crown'],
    ['Jamaican Scotch', 'scotch-bonnet'],
    ['Orange Habanero', 'habanero-orange'],
    ['Aji Limon', 'lemon-drop-aji-limon'],
  ])('synonyme d’alias « %s » trouve %s', (q, expected) => {
    expect(topId(q)).toBe(expected);
  });
});
