export const FORMATS = new Set(['Mobile', 'A4', 'paysage', 'carré']);
export const CHARTERS = new Set(['creme-pinceau', 'enfant-cadres', 'autre']);
export const FAMILIES = new Set(['germination', 'jeunes-plants', 'racines', 'contenants', 'lumiere', 'climat', 'eau', 'ph-ec', 'nutrition', 'terreau', 'coco', 'living-soil', 'hydroponie', 'pleine-terre', 'environnements', 'taille-conduite', 'fleurs-pollinisation', 'fructification', 'recolte-conservation', 'cuisine', 'securite', 'diagnostic', 'maladies-ravageurs', 'materiel', 'reproduction', 'science-piquant', 'biologie', 'botanique', 'histoire', 'variete', 'collection', 'autre']);
export const BLOCKS = new Set(['definition', 'steps', 'stepGrid', 'stageTable', 'dosageTable', 'doDont', 'keyPoints', 'materials', 'formula', 'examples', 'important', 'progression', 'scale', 'monthCalendar', 'rankingTable', 'map', 'crossSection', 'comparison', 'story', 'hero', 'infoRows', 'ratingRows', 'tintedPanel', 'tagline', 'autre']);
export const VERDICTS = new Set(['très faible', 'faible', 'moyenne', 'élevée']);
export const EDITORIAL_VALUES = new Set(['utile', 'évidente', 'hors sujet']);
export const TARGET_KINDS = new Set(['existing-page', 'new-subject', 'variety', 'computed-collection', 'unclassified']);
export const TARGET_DOMAINS = new Set([
  '01-bases', '02-graines-et-germination', '03-jeunes-plants', '04-racines',
  '05-contenants-et-rempotage', '06-lumiere', '07-temperature-humidite-et-climat',
  '08-eau-et-arrosage', '09-ph-et-ec', '10-nutrition', '11-terreau', '12-coco',
  '13-living-soil-et-no-till', '14-hydroponie', '15-pleine-terre-et-sol',
  '16-environnements', '17-taille-et-conduite', '18-fleurs-et-pollinisation',
  '19-fructification-et-maturation', '20-recolte-et-conservation', '21-cuisine',
  '22-securite', '23-diagnostic-lire-la-plante', '24-maladies-ravageurs-lutte',
  '25-materiel-et-equipement', '26-reproduction-bouturage-hybridation',
  '27-science-du-piquant', '28-biologie-de-la-plante', '29-botanique', '30-histoire',
  '31-a-propos-de-ce-guide', '32-glossaire', '33-superhots', 'varietes', 'collections',
  '_a-classer',
]);
export const REQUIRED = ['source_file', 'format', 'title', 'subtitle', 'charter', 'family', 'plan_page_guess', 'summary', 'sections', 'images', 'text_density', 'key_messages', 'keep', 'avoid', 'issues', 'language'];

const isStringArray = (value) => Array.isArray(value) && value.every((item) => typeof item === 'string');
const isSlug = (value) => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const isNullableObject = (value) => value === null || (value && typeof value === 'object' && !Array.isArray(value));

export function validateDraftCard(d, filename = '(sans nom)') {
  const problems = [];
  const problem = (message) => problems.push(`${filename}: ${message}`);

  if (!d || typeof d !== 'object' || Array.isArray(d)) return [`${filename}: objet JSON attendu`];
  for (const key of REQUIRED) if (!(key in d)) problem(`champ manquant ${key}`);
  if (!FORMATS.has(d.format)) problem(`format inconnu « ${d.format} »`);
  if (!CHARTERS.has(d.charter)) problem(`charter inconnu « ${d.charter} »`);
  if (!FAMILIES.has(d.family)) problem(`family inconnue « ${d.family} »`);
  if (!Array.isArray(d.sections) || d.sections.length === 0) problem('sections vide');
  for (const section of d.sections ?? []) {
    if (!BLOCKS.has(section.block_type)) problem(`block_type inconnu « ${section.block_type} » (${section.heading})`);
  }
  if (!d.text_density || !VERDICTS.has(d.text_density.verdict)) problem('verdict de densité inconnu');

  if ('batch' in d || 'sorting' in d || 'source_sha256' in d) {
    if (typeof d.batch !== 'string' || !d.batch) problem('batch manquant ou vide');
    if (typeof d.source_sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(d.source_sha256)) problem('source_sha256 doit être une empreinte SHA-256 minuscule');
    const sorting = d.sorting;
    if (!sorting || typeof sorting !== 'object' || Array.isArray(sorting)) {
      problem('sorting manquant ou invalide');
    } else {
      if (sorting.visual_reviewed !== true) problem('sorting.visual_reviewed doit valoir true');
      if (!isSlug(sorting.canonical_subject)) problem('sorting.canonical_subject doit être un slug non vide');
      if (!EDITORIAL_VALUES.has(sorting.editorial_value)) problem(`sorting.editorial_value inconnu « ${sorting.editorial_value} »`);
      if (!isSlug(sorting.variant_group)) problem('sorting.variant_group doit être un slug non vide');
      if (!isStringArray(sorting.related_subjects) || !sorting.related_subjects.every(isSlug)) problem('sorting.related_subjects doit contenir uniquement des slugs');

      const target = sorting.primary_target;
      if (!target || typeof target !== 'object' || Array.isArray(target)) {
        problem('sorting.primary_target manquant ou invalide');
      } else {
        if (!TARGET_KINDS.has(target.kind)) problem(`sorting.primary_target.kind inconnu « ${target.kind} »`);
        if (!TARGET_DOMAINS.has(target.domain)) problem(`sorting.primary_target.domain inconnu « ${target.domain} »`);
        if (!isSlug(target.subject)) problem('sorting.primary_target.subject doit être un slug non vide');
      }

      if (!isNullableObject(sorting.merge_candidate)) problem('sorting.merge_candidate doit être un objet ou null');
      if (sorting.merge_candidate) {
        if (!isSlug(sorting.merge_candidate.subject) || typeof sorting.merge_candidate.reason !== 'string' || !sorting.merge_candidate.reason) problem('sorting.merge_candidate exige subject (slug) et reason');
      }
      if (!isNullableObject(sorting.thematic_catalogue)) problem('sorting.thematic_catalogue doit être un objet ou null');
      if (sorting.thematic_catalogue) {
        if (!isSlug(sorting.thematic_catalogue.id) || typeof sorting.thematic_catalogue.label !== 'string' || !sorting.thematic_catalogue.label) problem('sorting.thematic_catalogue exige id (slug) et label');
      }
    }
  }
  return problems;
}
