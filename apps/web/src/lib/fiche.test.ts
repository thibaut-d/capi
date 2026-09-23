// Les dérivations d'affichage de la fiche longue (src/lib/fiche.ts). Les cas viennent des données
// réelles : `packages/content/varieties/carolina-reaper.json`, `refs/suppliers.json`,
// `crops/chili.json` — pas d'exemple inventé, pour que le test tombe si la donnée change de forme.
import type { Supplier } from '@capi/content/schemas';
import { describe, expect, it } from 'vitest';
import {
  accentFrom, ccLabel, countedSuppliers, fill, initials, joinNames, orderSuppliers, readLabel, shown,
  regionName, scaleReference, shipping, slugTitle,
} from './fiche';

type MarketSupplier = Parameters<typeof orderSuppliers>[0][number];

/** Extrait du référentiel réel (packages/content/refs/suppliers.json, lu le 2026-09-22). */
const REF: Supplier[] = [
  { id: 'fatalii', name: 'Fatalii Seeds', country: 'FI', type: 'producer', shipsTo: ['WORLD'], catalogUrl: null, seen: '2026-09-19' },
  { id: 'coqhot', name: 'CoqHot', country: 'FR', type: 'producer', shipsTo: ['FR', 'WORLD'], catalogUrl: null, seen: '2026-09-19' },
  { id: 'tummelsta', name: 'Tummelsta Chili', country: 'SE', type: 'producer', shipsTo: ['EU'], catalogUrl: null, seen: '2026-09-19' },
  { id: 'seaspring', name: 'Sea Spring Seeds', country: 'UK', type: 'producer', shipsTo: ['UK'], catalogUrl: null, seen: '2026-09-19' },
  { id: 'bjarnes', name: "Bjarne's frø og planter", country: 'DK', type: 'reseller', shipsTo: null, catalogUrl: null, seen: '2026-09-19' },
  { id: 'ebay', name: 'eBay', country: null, type: 'marketplace', shipsTo: ['WORLD'], catalogUrl: null, seen: '2026-09-19' },
  { id: 'pepperfriends', name: 'Pepperfriends', country: 'IT', type: 'association', shipsTo: ['EU'], catalogUrl: null, seen: '2026-09-19' },
];
const refs = new Map(REF.map((s) => [s.id, s]));
const supplier = (id: string, role: MarketSupplier['role'], extra: Partial<MarketSupplier> = {}): MarketSupplier =>
  ({ id, role, url: `https://example.test/${id}`, seen: '2026-09-20', ...extra });

describe('orderSuppliers (design § 4.1)', () => {
  it('met en tête ceux qui expédient chez le lecteur (UE ou monde), avant les nationaux', () => {
    const order = orderSuppliers([supplier('seaspring', 'producer'), supplier('fatalii', 'producer')], refs);
    expect(order.map((s) => s.id)).toEqual(['fatalii', 'seaspring']);
  });

  it("classe l'obtenteur, puis les producteurs, puis les revendeurs à expédition égale", () => {
    const order = orderSuppliers(
      [supplier('bjarnes', 'reseller'), supplier('fatalii', 'producer'), supplier('coqhot', 'breeder')],
      new Map([...refs].map(([id, s]) => [id, { ...s, shipsTo: ['EU'] }])),
    );
    expect(order.map((s) => s.role)).toEqual(['breeder', 'producer', 'reseller']);
  });

  it('départage deux producteurs par le rang de meilleures ventes, puis par le nom', () => {
    const ranked = orderSuppliers([supplier('fatalii', 'producer', { bestsellerRank: 10 }), supplier('coqhot', 'producer', { bestsellerRank: 1 })], refs);
    expect(ranked.map((s) => s.id)).toEqual(['coqhot', 'fatalii']);
    const unranked = orderSuppliers([supplier('fatalii', 'producer'), supplier('coqhot', 'producer')], refs);
    expect(unranked.map((s) => s.id)).toEqual(['coqhot', 'fatalii']);
  });

  it("écarte un identifiant absent du référentiel plutôt que d'inventer un nom", () => {
    expect(orderSuppliers([supplier('inconnu', 'producer'), supplier('fatalii', 'producer')], refs).map((s) => s.id)).toEqual(['fatalii']);
  });

  it('recopie pays, expédition, rang et « plants seulement » du référentiel et de la fiche', () => {
    const [only] = orderSuppliers([supplier('coqhot', 'producer', { plantsOnly: true, bestsellerRank: 1 })], refs);
    expect(only).toMatchObject({ name: 'CoqHot', country: 'FR', shipsTo: ['FR', 'WORLD'], plantsOnly: true, bestsellerRank: 1 });
  });

  it('est stable : deux appels sur la même entrée rendent le même ordre', () => {
    const entries = [supplier('bjarnes', 'reseller'), supplier('tummelsta', 'producer'), supplier('fatalii', 'producer'), supplier('seaspring', 'producer')];
    const once = orderSuppliers(entries, refs).map((s) => s.id);
    expect(orderSuppliers(entries, refs).map((s) => s.id)).toEqual(once);
    expect(once).toEqual(['fatalii', 'tummelsta', 'seaspring', "bjarnes"]);
  });
});

describe('countedSuppliers (§ 0.2 : ce que compte la règle du niveau)', () => {
  const countTypes = ['producer', 'reseller'];
  it('ne compte ni les places de marché ni les associations', () => {
    const entries = [supplier('fatalii', 'producer'), supplier('ebay', 'reseller'), supplier('pepperfriends', 'reseller')];
    expect(countedSuppliers(entries, refs, countTypes)).toBe(1);
  });
  it('compte une seule fois deux enseignes du même groupe', () => {
    const grouped = new Map(refs);
    grouped.set('coqhot', { ...REF[1]!, groupId: 'g' });
    grouped.set('fatalii', { ...REF[0]!, groupId: 'g' });
    expect(countedSuppliers([supplier('coqhot', 'producer'), supplier('fatalii', 'producer')], grouped, countTypes)).toBe(1);
  });
  it('ignore un identifiant inconnu du référentiel', () => {
    expect(countedSuppliers([supplier('inconnu', 'producer')], refs, countTypes)).toBe(0);
  });
});

describe('shipping (zones du référentiel)', () => {
  it('traite WORLD et EU comme des sentinelles, pas comme des pays', () => {
    expect(shipping(['FR', 'WORLD']).key).toBe('shipsWorldwide');
    expect(shipping(['EU']).key).toBe('shipsEurope');
  });
  it('nomme les pays quand la zone est nationale', () => {
    expect(shipping(['UK', 'IE'])).toEqual({ key: 'shipsTo', zones: ['UK', 'IE'] });
  });
  it('dit « expédie chez toi » dès que le pays du lecteur est couvert', () => {
    expect(shipping(['FR', 'WORLD'], 'FR').key).toBe('shipsToYou');
  });
  it('évite de répéter le pays du semencier (« Suisse · expédie vers Suisse »)', () => {
    expect(shipping(['CH'], undefined, 'CH').key).toBe('shipsDomestic');
    expect(shipping(['UK', 'IE'], undefined, 'UK').key).toBe('shipsTo');
  });
  it('ne devine rien quand le référentiel ne précise pas la zone', () => {
    expect(shipping(null).key).toBe('shipsUnknown');
    expect(shipping([]).key).toBe('shipsUnknown');
  });
});

describe('readLabel (ornements des fichiers de scores, § 3.1)', () => {
  it('retire le « ~ » final et le signale (carolina-reaper : « Pot moyen ~ »)', () => {
    expect(readLabel('Pot moyen ~')).toEqual({ text: 'Pot moyen', tilde: true });
    expect(readLabel('Tolère la coupe ~')).toEqual({ text: 'Tolère la coupe', tilde: true });
  });
  it('retire le préfixe « Estimé — »', () => {
    expect(readLabel('Estimé — Cycle long')).toEqual({ text: 'Cycle long', tilde: true });
  });
  it('retire le suffixe « (annoncé) » sans poser de « ~ » : un chiffre vendeur n’est pas une estimation', () => {
    expect(readLabel('Précoce (annoncé)')).toEqual({ text: 'Précoce', tilde: false });
  });
  it('laisse intact un libellé sans ornement', () => {
    expect(readLabel('Superhot')).toEqual({ text: 'Superhot', tilde: false });
    expect(readLabel('Demande de l’attention')).toEqual({ text: 'Demande de l’attention', tilde: false });
  });
  it('respecte le drapeau `estimated` de la note même sans ornement', () => {
    expect(readLabel('Bon', true)).toEqual({ text: 'Bon', tilde: true });
  });
});

describe('accentFrom (§ 4.1 : dérivé de fruit.color.tags[0], jamais saisi)', () => {
  it('prend la première couleur du fruit', () => {
    expect(accentFrom(['red'])).toBe('red');
    expect(accentFrom(['green', 'red'])).toBe('green');
  });
  it('ramène les couleurs sans accent propre sur le plus proche', () => {
    expect(accentFrom(['chocolate'])).toBe('brown');
    expect(accentFrom(['peach'])).toBe('orange');
    expect(accentFrom(['black'])).toBe('purple');
  });
  it('a un repli quand la fiche ne donne aucune couleur', () => {
    expect(accentFrom([])).toBe('red');
  });
});

describe('scaleReference (repères de crops/chili.json)', () => {
  const heights = [
    { maxCm: 40, ref: { fr: 'sur un rebord de fenêtre' } },
    { maxCm: 100, ref: { fr: "jusqu'à la taille d'un enfant de 6 ans" } },
    { maxCm: 180, ref: { fr: "jusqu'à un adulte" } },
  ];
  const fruits = [
    { maxCm: 1.5, ref: { fr: 'comme un petit pois' } },
    { maxCm: 3, ref: { fr: 'comme une pièce de 2 €' } },
    { maxCm: 6, ref: { fr: 'comme une grosse fraise' } },
  ];
  it('prend le premier palier qui contient la valeur (Reaper : 100 cm, 5 cm)', () => {
    expect(scaleReference(heights, 100)?.fr).toBe("jusqu'à la taille d'un enfant de 6 ans");
    expect(scaleReference(fruits, 5)?.fr).toBe('comme une grosse fraise');
  });
  it('prend la borne exacte et non le palier suivant', () => {
    expect(scaleReference(heights, 40)?.fr).toBe('sur un rebord de fenêtre');
  });
  it('ne rend rien au-delà du dernier palier plutôt que de forcer le plus grand', () => {
    expect(scaleReference(heights, 300)).toBeUndefined();
    expect(scaleReference([], 50)).toBeUndefined();
  });
});

describe('petites dérivations', () => {
  it('regionName traduit un code ISO et laisse passer les zones qui n’en sont pas', () => {
    expect(regionName('FI', 'fr')).toBe('Finlande');
    expect(regionName('FI', 'en')).toBe('Finland');
    // « FR-DOM » et « UK-NI » existent dans le référentiel et ne sont pas des codes ISO de région.
    expect(regionName('FR-DOM', 'fr')).toBe('FR-DOM');
    expect(regionName('WORLD', 'fr')).toBe('WORLD');
  });
  it('joinNames suit la langue de la page', () => {
    expect(joinNames(['Royaume-Uni', 'Irlande'], 'fr')).toBe('Royaume-Uni et Irlande');
    expect(joinNames(['Germany'], 'en')).toBe('Germany');
  });
  it('fill remplit les emplacements et vide les inconnus', () => {
    expect(fill('≥ {n} PPFD', { n: 400 })).toBe('≥ 400 PPFD');
    expect(fill('{a}-{b}', { a: 1 })).toBe('1-');
  });
  it('initials prend les capitales du nom, sinon les deux premières lettres', () => {
    expect(initials('CoqHot')).toBe('CH');
    expect(initials('Fatalii Seeds')).toBe('FS');
    expect(initials('Semillas.de')).toBe('SE');
  });
  it('slugTitle rend un identifiant lisible sans inventer de nom', () => {
    expect(slugTitle('7-pot-primo')).toBe('7 Pot Primo');
    expect(slugTitle('trinidad-moruga-scorpion')).toBe('Trinidad Moruga Scorpion');
  });
  it('shown : les trois états d’une valeur à l’écran', () => {
    // Décision du propriétaire, 2026-09-23 : une valeur estimée s’affiche « ~ valeur » **et** porte sa
    // raison dans le flux ; une valeur sourcée garde sa note habituelle ; une valeur absente n’a
    // pas de ligne — c’est l’appelant qui ne l’ajoute pas.
    expect(shown('60 – 100 cm', undefined, undefined, 'comme un enfant')).toEqual({ value: '60 – 100 cm', note: 'comme un enfant' });
    expect(shown('60 – 100 cm', { estimated: false }, 'jamais lu', 'comme un enfant')).toEqual({ value: '60 – 100 cm', note: 'comme un enfant' });
    // Estimée : le « ~ » précède la valeur et la raison remplace la note, parce qu’elle compte plus.
    expect(shown('60 – 100 cm', { estimated: true }, 'estimé d’après l’espèce', 'comme un enfant'))
      .toEqual({ value: '~ 60 – 100 cm', note: 'estimé d’après l’espèce' });
    // Estimée sans raison traduite (cas impossible dans le contenu, le schéma l’interdit) : on garde
    // au moins le marqueur, jamais la valeur nue.
    expect(shown('5 L', { estimated: true }, undefined, 'pour produire')).toEqual({ value: '~ 5 L', note: 'pour produire' });
  });
  it('ccLabel raccourcit une licence Creative Commons et se tait sur les autres', () => {
    expect(ccLabel('CC-BY-SA-3.0')).toBe('CC BY-SA');
    expect(ccLabel('CC-BY-4.0')).toBe('CC BY');
    expect(ccLabel('CC0')).toBe('CC0');
    expect(ccLabel('public-domain')).toBe('');
  });
});
