import { deriveNeeds, toVarietyCard, type Needs } from '@capi/domain';
import type { Crop } from '../schemas/crop';
import type { Variety } from '../schemas/variety';
import type { LocalizedText } from '../schemas/common';

/**
 * L'index léger servi à l'application (`/varieties.index.json`, pré-caché) : de quoi dessiner une
 * carte (structure v4 § 1) et filtrer, jamais les textes longs. Une fiche « information seulement »
 * (`kind: infoOnly`) n'a ni plante, ni traits, ni notes : ces champs y sont absents.
 *
 * Il part de la **même projection** que la carte (`toVarietyCard`, `packages/domain/src/card`) et
 * en diffère sur trois points seulement, pour rester petit et servir le moteur : il garde `name`
 * localisé (un seul fichier pour toutes les langues) et **toutes** les notes, et il enlève ce qui
 * ne sert qu'à l'affichage (photo, arômes, port, particularités, obtenteur, F1).
 */
/** Tolérance à un axe (froid, chaleur, saison courte) : le même niveau que `traits.*.level`. */
type Level = 'low' | 'medium' | 'high';

export type VarietyIndexEntry = {
  id: string; crop: string; kind: string; name: LocalizedText; access: string;
  species?: string; heightCm?: [number, number]; maturationDays?: [number, number];
  scores: Record<string, number>; tier?: string; level?: number;
  // Ce qui suit sert le catalogue (recherche et filtres, spec § 8) — omis quand vide pour tenir le
  // budget de 150 Ko gzip pour 1 500 variétés.
  /** Autres noms du commerce (recherche § 3). */
  aliases?: string[];
  /** Borne haute SHU retenue par la fiche, utilisée par le tri de force du catalogue. */
  heatMaxShu?: number;
  /** Noms des formes mineures (recherche § 3). */
  forms?: string[];
  /** `fruit.color.tags` (filtre couleur § 4). */
  colors?: string[];
  /** `taste.aromas.tags` (filtre arômes § 4). */
  aromas?: string[];
  /** Niveaux de tolérance (filtres « froid », « chaleur », « saison courte » § 4). */
  tolerances?: { cold?: Level; heat?: Level; shortSeason?: Level };
  /** `lineage.family`, quand la fiche appartient à une lignée partagée (§ 7). */
  family?: string;
  /** Grade et « estimée » de chaque note, par axe (honnêteté des classements § 5). */
  scoreMeta?: Record<string, { grade?: string; estimated?: boolean }>;
  /** Besoins du moteur (spec moteur § 3), calculés au build ; `{}` pour une fiche « information seulement ». */
  needs: Needs;
  /** `plant.decorative.score` (préférence « décoratif » du profil, spec moteur § 4.1). */
  decorative?: number;
  /** Membres d'une entrée de recherche `family` ; absent sur une variété. */
  members?: string[];
};

export type Family = { id: string; name: LocalizedText; members: string[] };

export function buildVarietyIndex(varieties: Variety[], crops: Crop[], families: Family[] = []): VarietyIndexEntry[] {
  const entries = varieties.map((v) => {
    const engine = crops.find((c) => c.id === v.crop)?.engine;
    const card = toVarietyCard(v);
    const tolerances: VarietyIndexEntry['tolerances'] = {
      ...(v.traits?.coldTolerance?.level ? { cold: v.traits.coldTolerance.level } : {}),
      ...(v.traits?.heatTolerance?.level ? { heat: v.traits.heatTolerance.level } : {}),
      ...(v.traits?.shortSeason?.level ? { shortSeason: v.traits.shortSeason.level } : {}),
    };
    const scoreMeta = Object.fromEntries(
      Object.entries(v.scores ?? {}).flatMap(([k, s]) => (s ? [[k, { ...(s.grade ? { grade: s.grade } : {}), estimated: s.estimated ?? false }]] : [])),
    );
    // Les noms commerciaux sont souvent identiques. Le repli sur fr conserve alors
    // le nom affiché et évite de stocker une seconde copie dans le cache hors ligne.
    const name = { ...v.name };
    if (name.en === name.fr) delete name.en;
    return {
      id: card.id, crop: v.crop, kind: card.kind, name, access: v.access,
      ...(card.species ? { species: card.species } : {}),
      ...(card.heightCm ? { heightCm: [...card.heightCm] as [number, number] } : {}),
      ...(card.maturationDays ? { maturationDays: [...card.maturationDays.range] as [number, number] } : {}),
      scores: Object.fromEntries(Object.entries(v.scores ?? {}).flatMap(([k, s]) => (s ? [[k, s.score]] : []))),
      ...(card.tier ? { tier: card.tier } : {}),
      ...(v.level !== undefined ? { level: v.level } : {}),
      ...(v.aliases.length > 0 ? { aliases: v.aliases } : {}),
      ...(v.chili?.scovilleShu ? { heatMaxShu: v.chili.scovilleShu.range[1] } : {}),
      ...(v.forms.length > 0 ? { forms: v.forms.map((f) => f.name) } : {}),
      ...(v.fruit?.color?.tags.length ? { colors: v.fruit.color.tags } : {}),
      ...(v.taste?.aromas?.tags.length ? { aromas: v.taste.aromas.tags } : {}),
      ...(Object.keys(tolerances).length > 0 ? { tolerances } : {}),
      ...(v.lineage?.family ? { family: v.lineage.family } : {}),
      ...(Object.keys(scoreMeta).length > 0 ? { scoreMeta } : {}),
      needs: engine && v.kind !== 'infoOnly' ? deriveNeeds(v, engine) : {},
      ...(v.plant?.decorative ? { decorative: v.plant.decorative.score } : {}),
    };
  });
  return [
    ...entries,
    ...families.map((family): VarietyIndexEntry => ({
      id: family.id,
      crop: '',
      kind: 'family',
      name: family.name,
      access: 'family',
      scores: {},
      needs: {},
      members: family.members,
    })),
  ];
}

/** Dans le JSON de transport, @heat reprend le texte du besoin heat de cette même fiche.
 * Un texte littéral qui commence par @ est échappé par un deuxième @.
 * Les références visent toujours le premier texte, jamais une autre référence. */
export function packVarietyIndex(entries: VarietyIndexEntry[]): VarietyIndexEntry[] {
  return entries.map((entry) => {
    const first = new Map<string, string>();
    const needs = structuredClone(entry.needs);
    for (const [field, need] of Object.entries(needs)) {
      if (typeof need !== 'object') continue;
      const text = need.reason;
      const previous = first.get(text);
      if (previous && text.length > previous.length + 1) {
        need.reason = '@' + previous;
      } else {
        first.set(text, field);
        if (text.startsWith('@')) need.reason = '@' + text;
      }
    }
    return { ...entry, needs };
  });
}

/** Lecture des index récents et des anciennes fiches sans renvois. */
export function unpackVarietyIndex(entries: VarietyIndexEntry[]): VarietyIndexEntry[] {
  return entries.map((entry) => {
    const needs = { ...entry.needs };
    for (const [field, need] of Object.entries(entry.needs)) {
      if (typeof need !== 'object' || !need.reason.startsWith('@')) continue;
      const key = need.reason.slice(1);
      const source = entry.needs[key as keyof Needs];
      if (!key.startsWith('@') && typeof source !== 'object') {
        throw new Error(`${entry.id}: ${field} → ${key}`);
      }
      const text = typeof source === 'object' ? source.reason : need.reason;
      Object.assign(needs, { [field]: { ...need, reason: text.startsWith('@@') ? text.slice(1) : text } });
    }
    return { ...entry, needs };
  });
}
