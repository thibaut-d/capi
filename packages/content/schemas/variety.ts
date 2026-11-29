// Le modèle v4 d'une fiche variété : docs/content/variety-card-structure.md § 4 (bloc JSON),
// § 4.1 (règles), § 4.5 (preuves), § 4.6 (marché). Tronc commun à toute culture + un bloc propre à
// la culture, dont la clé est la valeur de `crop`. Aucun import de plateforme : ce module est lu
// par l'entrée navigateur comme par les collections Astro.
//
// Ce que le schéma n'exige pas, le validateur (tools/validate-content) le vérifie : niveau de
// marché recalculé, notes identiques aux fichiers de scores, images attribuées, `related` existants.
import { z } from 'zod';
import { access, crop, grade, id, isoDate, level, localizedText, range, score } from './common';
import {
  aromaTag, burnDuration, burnOnset, colorTag, diseaseTag, estimateBasis, evidenceEvent, frostLevel, habitTag, heightLever,
  iconName, levelTag, lightLevel, lineageRole, marketTier, maturationFrom, reputedForm, scovilleBasis, shapeTag, species,
  stability, supplierRole, tasteSignal, unavailableReason, useTag, varietyKind, winterEvidence,
} from './enums';
import { selectionEnvironment } from './refs';

/**
 * **Les trois états d'une valeur** (décision du propriétaire, 2026-09-23, qui remplace la règle du
 * matin « un trait sans source ne s'écrit pas ») :
 *
 * 1. **sourcée** — une source la donne, elle la soutient par `sources[].supports` ;
 * 2. **estimée** — personne ne la mesure sur cette variété, mais on sait raisonner. Elle porte
 *    alors `estimated: true`, son `basis` (sur quoi le raisonnement s'appuie) et son `why` (la
 *    raison en clair). L'écran affiche « ~ valeur » **et** la raison à côté, dans le flux ;
 * 3. **absente** — on ne sait pas et on ne peut pas raisonner : le champ n'est pas écrit.
 *
 * Ce qui est interdit, et que ce schéma refuse : une valeur qui se présente comme un fait alors
 * qu'elle est un raisonnement — c'est-à-dire `estimated: true` sans `basis` ou sans `why`.
 *
 * `estimable()` pose cette enveloppe sur n'importe quel objet de valeur. Les traits qui portaient
 * déjà un `why` le gardent : c'est le même champ, « pourquoi cette valeur ».
 */
const estimable = <T extends z.ZodRawShape>(shape: T) =>
  z.object({ ...shape, estimated: z.boolean().optional(), basis: estimateBasis.optional(), why: localizedText.optional() })
    .superRefine((value, ctx) => {
      // Le `shape` est générique : Zod ne sait pas narrower les trois clés qu'on vient d'ajouter.
      const v = value as { estimated?: boolean; basis?: unknown; why?: unknown };
      if (v.estimated !== true) return;
      for (const key of ['basis', 'why'] as const) {
        if (v[key] === undefined) {
          ctx.addIssue({
            code: 'custom', path: [key],
            message: `valeur estimée : « ${key} » est obligatoire — dis sur quoi tu t'appuies (basis : species, lineage, derived ou vendor) et pourquoi en clair (why), sinon un raisonnement s'affiche comme un fait`,
          });
        }
      }
    });

/**
 * Une note d'axe (§ 3.1) : toujours **dérivée** du fichier de preuves de l'axe par son script.
 * `label`, `why`, `grade`, `caveat` et `estimated` sont recopiés du fichier de scores, jamais rédigés ;
 * le validateur refuse une fiche qui en diverge. Une note peut être absente (« non noté »).
 */
const scoreBlock = z.object({
  score,
  label: localizedText,
  why: localizedText.optional(),
  grade: grade.optional(),
  caveat: localizedText.nullable().optional(),
  estimated: z.boolean().optional(),
});
export type ScoreBlock = z.infer<typeof scoreBlock>;

/** `text` s'affiche, `tags` filtrent et recommandent — jamais affichés tels quels (§ 4.1). */
const textTags = <T extends z.ZodType>(tag: T) => z.object({ text: localizedText, tags: z.array(tag).default([]) });
const iconText = z.object({ icon: iconName, text: localizedText });

// — 7 bis · Preuves observées par scénario (§ 4.5) : des preuves, jamais des verdicts —
const windowProduction = z.object({
  grade,
  events: z.array(evidenceEvent).default([]),
  winterEvidence: winterEvidence,
  observations: z.array(z.string()).min(1),
  caveat: localizedText.nullable().optional(),
});
const compactPruning = z.object({
  grade,
  // null quand la source ne donne pas la hauteur tenue.
  heightHeldCm: z.number().positive().nullable(),
  heightLever,
  fruitAfterPruning: z.boolean(),
  observations: z.array(z.string()).min(1),
  caveat: localizedText.nullable().optional(),
});
const frostSurvival = z.object({
  grade,
  minObservedC: z.number(),
  // Plage où la survie est répliquée par des cultivateurs indépendants.
  reliableRangeC: range.nullable().optional(),
  regrowthFromBase: z.boolean(),
  observations: z.array(z.string()).min(1),
  caveat: localizedText.nullable().optional(),
});
const tasteReputation = z.object({
  grade,
  signals: z.array(tasteSignal).default([]),
  independentPublishers: z.number().int().nonnegative(),
  // Union des descripteurs sourcés ; alimente taste.aromas.tags.
  descriptors: z.array(aromaTag).default([]),
  reputedForm: reputedForm.nullable().optional(),
  variants: z.array(z.string()).default([]),
  estimated: z.boolean().default(false),
  estimatedFrom: z.string().optional(),
  observations: z.array(z.string()).min(1),
  caveat: localizedText.nullable().optional(),
});
const evidenceSchema = z.object({
  windowProduction: windowProduction.optional(),
  compactPruning: compactPruning.optional(),
  frostSurvival: frostSurvival.optional(),
  tasteReputation: tasteReputation.optional(),
});
export type Evidence = z.infer<typeof evidenceSchema>;

// — 10 bis · Marché (§ 4.6) : dire honnêtement d'où vient la graine —
const marketSupplier = z.object({
  id,
  role: supplierRole,
  url: z.string().url(),
  // Date de lecture de l'URL : une entrée est une source commerciale ouverte et datée.
  seen: isoDate,
  bestsellerRank: z.number().int().positive().optional(),
  // Vendu en plants seulement : compte comme disponible, affiché « plants seulement ».
  plantsOnly: z.boolean().optional(),
});
const marketSchema = z.object({
  stability,
  // La génération annoncée par le vendeur (« F4 ») quand stability = selection.
  generation: z.string().nullable().optional(),
  // Trois états : true / false documenté / absent quand personne ne l'établit.
  proprietary: z.boolean().optional(),
  breeder: z.object({ name: z.string(), supplierId: id.optional() }).optional(),
  suppliers: z.array(marketSupplier).default([]),
  // Calculé par le validateur (§ 0.2) : une valeur écrite à la main qui ne correspond pas échoue.
  tier: marketTier,
});
export type Market = z.infer<typeof marketSchema>;

/** Formes mineures regroupées dans cette fiche (§ 0.3) : couleur, nom commercial d'un autre vendeur. */
const formSchema = z.object({
  name: z.string(),
  color: colorTag.optional(),
  suppliers: z.array(id).default([]),
  image: z.string().optional(),
});

// — Bloc propre au piment (crop === 'chili') —
const chiliSchema = z.object({
  species,
  // `basis: "estimated"` est une estimation comme une autre : elle dit **pourquoi** (même règle que
  // `estimable`, appliquée ici au seul champ qui portait déjà sa provenance).
  scovilleShu: z.object({
    range,
    basis: scovilleBasis,
    why: localizedText.optional(),
    // Chiffres vendeurs divergents, affichés tels quels (Rawit : 50 k – 400 k).
    vendorRanges: z.array(z.object({ supplierId: id, range })).default([]),
  }).refine((s) => s.basis !== 'estimated' || s.why !== undefined, {
    message: 'scovilleShu estimé : « why » est obligatoire — dis sur quoi l\'estimation s\'appuie',
    path: ['why'],
  }).optional(),
  // Vrai pour un poivron (gros fruit à parois épaisses, sans capsaïcine).
  bellPepper: z.boolean().default(false),
  burn: z.object({ onset: burnOnset, duration: burnDuration }).optional(),
  reproduction: z.object({
    selfFertile: z.object({ value: z.boolean(), note: localizedText.optional() }).optional(),
    allogamyPossible: z.object({ value: z.boolean(), note: localizedText.optional() }).optional(),
    selfIncompatible: z.object({ value: z.boolean(), note: localizedText.optional() }).optional(),
  }).optional(),
});
export type Chili = z.infer<typeof chiliSchema>;

// — 7 · Traits universels : ce que le moteur croise avec les setups —
// Chaque trait est **facultatif** et **estimable** : on le source, on l'estime en le marquant, ou
// on ne l'écrit pas (les trois états, voir `estimable`). Une fourchette large est une façon honnête
// de dire l'incertitude : elle s'affiche entière, on n'en fait jamais une moyenne.
const traitsSchema = z.object({
  lightNeed: estimable({ level: lightLevel, ppfdMin: z.number().optional() }).optional(),
  coldTolerance: estimable({ level: levelTag, minNightC: z.number().optional() }).optional(),
  frostTolerance: estimable({ level: frostLevel, minC: z.number().optional() }).optional(),
  heatTolerance: estimable({ level: levelTag, maxDayC: z.number().optional() }).optional(),
  shortSeason: estimable({ level: levelTag }).optional(),
  // Facultatif depuis le 2026-09-23 (décision du propriétaire) : « une fiche peut se passer du
  // nombre de jours à maturité si on ne le connaît pas ».
  maturationDays: estimable({ range, from: maturationFrom }).optional(),
  // Premières fleurs, pour la frise du calendrier (§ 7 du design).
  flowerDays: estimable({ range, from: maturationFrom }).optional(),
  rootVolume: estimable({ level: levelTag }).optional(),
  potMinL: estimable({ value: z.number().positive() }).optional(),
  potRecommendedL: estimable({ range }).optional(),
  pruningTolerance: estimable({ level: levelTag, note: localizedText.optional() }).optional(),
  droughtTolerance: estimable({ level: levelTag }).optional(),
  // Les trois axes de résistance suivants sont absents tant qu'aucune observation ne les soutient.
  waterloggingTolerance: estimable({ level: levelTag }).optional(),
  lowFertilityTolerance: estimable({ level: levelTag }).optional(),
  saltTolerance: estimable({ level: levelTag, maxEcDsM: z.number().optional() }).optional(),
  // Continue de mûrir en automne frais (rocotos : high).
  lateSeason: estimable({ level: levelTag }).optional(),
  diseaseResistance: estimable({ tags: z.array(diseaseTag).min(1), note: localizedText.optional() }).optional(),
  perennial: estimable({ value: z.boolean() }).optional(),
});
export type Traits = z.infer<typeof traitsSchema>;

const base = z.object({
  id,
  crop,
  kind: varietyKind.default('variety'),
  access: access.default('free'),
  // Non affiché sur une fiche variété : sert au guide.
  level: level.optional(),
  // Pourquoi la variété est introuvable (fiche `infoOnly` seulement, § 4.1).
  unavailable: z.object({ reason: unavailableReason, text: localizedText, duplicateOf: id.optional() }).optional(),

  // 1–2 · Photo, nom, sous-titre, accroche
  name: localizedText,
  subtitle: localizedText.optional(),
  tagline: localizedText.optional(),
  // Sept emplacements de photo, **tous facultatifs** (décision du 2026-09-22) : presque aucune
  // variété n'a cinq photos libres, et une fiche sans photo se publie — le rendu se passe de chaque
  // emplacement absent. Le validateur avertit par emplacement vide (« publiable, mais pauvre ») et
  // n'échoue que sur une image déclarée sans entrée de manifeste, sans fichier ou sans attribution.
  // Chemins relatifs à assets/content/varieties/, attribution dans images.json.
  images: z.object({
    hero: z.string().nullable().optional(), plant: z.string().nullable().optional(), fruit: z.string().nullable().optional(),
    fruitCut: z.string().nullable().optional(), flower: z.string().nullable().optional(),
    potScale: z.string().nullable().optional(), seedling: z.string().nullable().optional(),
  }).optional(),
  annotations: z.array(z.object({ image: z.string(), text: localizedText })).default([]),
  // 0 à 2 particularités (décision du propriétaire du 2026-11-22) ; highlights[0], s'il existe, est aussi le badge du héros.
  highlights: z.array(z.object({ icon: iconName, text: localizedText, value: z.string().optional() })).max(2).default([]),
  // Autres noms du commerce et orthographes, repris de variety-ids.json ; indexés, jamais un titre.
  aliases: z.array(z.string()).default([]),
  // 1 à 4 fiches « à comparer avec », saisies.
  related: z.array(id).max(4).default([]),

  // 3 · Notes — clés = axes de crops/<crop>.json ; une note absente vaut « non noté » (§ 4.1).
  scores: z.object({
    taste: scoreBlock.optional(), heat: scoreBlock.optional(), earliness: scoreBlock.optional(),
    ease: scoreBlock.optional(), productivity: scoreBlock.optional(), smallContainer: scoreBlock.optional(),
    pruning: scoreBlock.optional(),
  }).optional(),

  // 4 · La plante — `heightCm` est la hauteur naturelle ; la hauteur atteignable par la taille est
  // une dérivation du moteur, jamais un champ.
  plant: z.object({
    heightCm: estimable({ range, note: localizedText.optional() }).optional(),
    widthCm: estimable({ range }).optional(),
    habit: z.object({ text: localizedText, tag: habitTag }).optional(),
    decorative: z.object({ score, label: localizedText }).optional(),
  }).optional(),

  // 5 · Les fruits — `sequence` : couleurs dans l'ordre (« vert → orange → rouge »).
  fruit: z.object({
    color: textTags(colorTag).extend({ sequence: z.array(colorTag).default([]) }).optional(),
    sizeCm: estimable({ text: localizedText, range }).optional(),
    shape: textTags(shapeTag).optional(),
  }).optional(),

  // 6 · Goût et arômes
  taste: z.object({
    aromas: textTags(aromaTag).optional(),
    sensation: z.object({ text: localizedText }).optional(),
    uses: textTags(useTag).optional(),
  }).optional(),

  // 7 · Culture
  traits: traitsSchema.optional(),
  // La liste `estimated: []` de chemins (v4) est **retirée** le 2026-09-23 : chaque valeur porte
  // désormais son propre marqueur, avec la raison que la liste ne pouvait pas porter. Deux
  // marqueurs pour une même idée, c'est un marqueur qu'on oublie ; et un chemin mal orthographié
  // dans la liste ne marquait rien, en silence. Aucun consommateur ne la lisait hors de l'écran.
  evidence: evidenceSchema.optional(),

  // 8–9 · Points forts, faiblesses, conseils : 3 à 5 quand la section existe.
  strengths: z.array(iconText).max(5).default([]),
  weaknesses: z.array(iconText).max(5).default([]),
  tips: z.array(iconText).min(3).max(5).optional(),

  // 10 · Mode expert
  identity: z.object({
    // Facultative (décision du propriétaire du 2026-11-22) : une origine inconnue se laisse vide.
    origin: localizedText.optional(),
    // Un point sur la mini-carte muette (décision 9).
    originPoint: z.object({ lat: z.number().min(-90).max(90), lon: z.number().min(-180).max(180) }).optional(),
    // Ce que le nom veut dire, seulement quand c'est documenté ou que ça vaut l'anecdote (v4.1).
    nameOrigin: localizedText.optional(),
    breeder: localizedText.optional(),
    breederYear: z.number().int().optional(),
    // Le climat de naissance de la variété (refs/breeders-geography.json).
    selectedAt: z.object({
      breederId: z.string().optional(),
      place: localizedText.optional(),
      refCity: z.string().optional(),
      zone: z.number().int().min(1).max(14).optional(),
      environment: selectionEnvironment.default('unknown'),
    }).optional(),
  }),
  // Lignée partagée entre deux fiches qui se justifient toutes les deux (§ 0.3).
  lineage: z.object({ family: id, role: lineageRole, differs: localizedText.optional() }).optional(),
  // `summary` a été retiré en v4 : aucune question de lecteur n'y menait.
  // Une phrase à la main, une idée sur le piment, 12 mots au plus (décision du 2026-11-29) ;
  // le validateur compte les mots. Ce qui parle des sources va dans `sourcesNote`.
  closing: localizedText.optional(),
  // Note de la rédaction sur les sources (ce qu'elles disent, ce qui manque) : affichée dans « Sources ».
  sourcesNote: localizedText.optional(),
  // Le texte complet d'un champ visible devenu ligne courte (décision du 2026-11-29) : avis vendeur
  // par vendeur, désaccords, citations ; affiché dans « Détails » de sa section. `field` nomme le champ
  // (« identity.origin », « fruit.color », « highlights.0 », « strengths.2 »…).
  fieldDetails: z.array(z.object({
    field: z.string().regex(/^(subtitle|tagline|identity\.(origin|nameOrigin|breeder)|(highlights|strengths|weaknesses|tips)\.\d+|fruit\.(color|shape|sizeCm)|taste\.(aromas|uses|sensation)|plant\.habit|lineage\.differs)$/),
    text: localizedText,
  })).default([]),
  sources: z.array(z.object({ title: z.string(), url: z.string().url(), supports: z.array(z.string()).default([]) })).min(1),

  market: marketSchema.optional(),
  forms: z.array(formSchema).default([]),

  // Bloc propre à la culture : sa clé est la valeur de `crop`.
  chili: chiliSchema.optional(),
});

/**
 * Règles de § 4.1 qui tiennent dans le schéma. Le reste (niveau recalculé, notes comparées au
 * fichier de scores, images attribuées) demande les référentiels : c'est le validateur.
 */
export const varietySchema = base.superRefine((v, ctx) => {
  const err = (message: string, path: (string | number)[]) => ctx.addIssue({ code: 'custom', message, path });
  if (v.kind === 'infoOnly') {
    // Une fiche « information seulement » dit pourquoi la graine est introuvable, et rien qu'on ne
    // puisse pas savoir : ni notes, ni fournisseurs, ni conseils de culture (§ 0.1, § 4.1).
    if (!v.unavailable) err('une fiche infoOnly porte unavailable (raison + texte)', ['unavailable']);
    if (v.scores) err('une fiche infoOnly n’a pas de notes', ['scores']);
    if (v.tips) err('une fiche infoOnly n’a pas de conseils', ['tips']);
    if (v.market?.suppliers.length) err('une fiche infoOnly n’a pas de fournisseurs', ['market', 'suppliers']);
  } else {
    if (v.unavailable) err('unavailable n’existe que sur une fiche infoOnly', ['unavailable']);
    // `images` n'est plus de la liste : une fiche se publie sans photo (décision du 2026-09-22).
    for (const k of ['plant', 'fruit', 'taste', 'traits', 'market'] as const) {
      if (!v[k]) err(`une fiche variety porte ${k}`, [k]);
    }
    if (v.crop === 'chili' && !v.chili) err('crop = chili : le bloc chili est obligatoire', ['chili']);
    if (!v.market?.suppliers.length) err('une fiche variety publiée cite au moins un fournisseur daté', ['market', 'suppliers']);
  }
  // `proprietary` dit qu'un semencier l'a sélectionnée et nommée : il faut pouvoir le nommer.
  if (v.market?.proprietary && !v.market.breeder) err('market.proprietary exige market.breeder', ['market', 'breeder']);
  if (v.market?.proprietary === false && !v.sources.some((source) =>
    source.supports.includes('market') || source.supports.includes('market.proprietary'))) {
    err('market.proprietary = false exige une source qui documente ce statut', ['market', 'proprietary']);
  }
  if (v.market?.stability === 'selection' && !v.market.generation) {
    err('stability = selection : dire la génération annoncée (« F4 »)', ['market', 'generation']);
  }
  for (const [k, list] of [['strengths', v.strengths], ['weaknesses', v.weaknesses]] as const) {
    if (list.length > 0 && list.length < 3) err(`${k} : 3 à 5 quand la section existe`, [k]);
  }
  const dup = (xs: string[]) => xs.find((x, i) => xs.indexOf(x) !== i);
  const alias = dup(v.aliases.map((a) => a.toLowerCase()));
  if (alias) err(`alias en double : ${alias}`, ['aliases']);
  const form = dup(v.forms.map((f) => f.name.toLowerCase()));
  if (form) err(`forme en double : ${form}`, ['forms']);
  const rel = dup(v.related);
  if (rel) err(`related en double : ${rel}`, ['related']);
  if (v.related.includes(v.id)) err('related ne se cite pas elle-même', ['related']);
  // Une annotation manuscrite se pose sur une image réelle : un emplacement absent — ou déclaré
  // `null` parce que l'image n'existe pas encore — ne porte rien.
  const slots = v.images as Record<string, string | null | undefined> | undefined;
  if (v.annotations.some((a) => !slots?.[a.image])) {
    err('annotations : l’emplacement d’image n’existe pas ou est vide', ['annotations']);
  }
});
export type Variety = z.infer<typeof varietySchema>;
