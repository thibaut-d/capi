// Usage : node scripts/build-draft-card-preselection.mjs [--check]
// Présélectionne, sans déplacer ni supprimer, les fiches utiles des sujets à plusieurs variantes.
// Le score porte sur la clarté éditoriale décrite pendant la revue visuelle, jamais sur la vérité
// factuelle du contenu. Un gagnant est retenu par sous-angle et les quasi-égalités restent visibles.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const inventoryPath = path.join(root, 'docs', 'content', 'draft-card-selection-inventory.json');
const routingPath = path.join(root, 'docs', 'content', 'draft-card-routing.json');
const consolidationPath = path.join(root, 'docs', 'content', 'draft-card-merge-consolidation.json');
const reviewPath = path.join(root, 'docs', 'content', 'draft-card-preselection-review.json');
const alternativeAuditPath = path.join(root, 'docs', 'content', 'draft-card-alternative-audit.json');
const complementAuditPath = path.join(root, 'docs', 'content', 'draft-card-complement-audit.json');
const primaryAuditPath = path.join(root, 'docs', 'content', 'draft-card-primary-audit.json');
const postMergePrimaryAuditPath = path.join(root, 'docs', 'content', 'draft-card-post-merge-primary-audit.json');
const postMergeComplementAuditPath = path.join(root, 'docs', 'content', 'draft-card-post-merge-complement-audit.json');
const postMergeFinalistAuditPath = path.join(root, 'docs', 'content', 'draft-card-post-merge-finalist-audit.json');
const jsonOutput = path.join(root, 'docs', 'content', 'draft-card-preselection.json');
const markdownOutput = path.join(root, 'docs', 'content', 'draft-card-preselection.md');
const check = process.argv.slice(2).includes('--check');

if (process.argv.slice(2).some((argument) => argument !== '--check')) {
  throw new Error('Usage : node scripts/build-draft-card-preselection.mjs [--check]');
}

const compare = (left, right) => left.localeCompare(right, 'fr', { numeric: true });
const compact = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const unique = (values) => [...new Set(values.filter(Boolean))].sort(compare);
const round = (value) => Math.round(value * 10) / 10;
const markdownCell = (value) => String(value ?? '—').replaceAll('|', '\\|').replaceAll('\n', ' ');

function scoreCard(card) {
  const title = compact(card.title);
  const summary = compact(card.summary);
  const lower = `${title} ${summary}`.toLocaleLowerCase('fr');
  const words = summary.split(/\s+/u).filter(Boolean);
  const distinctWords = new Set(words.map((word) => word.toLocaleLowerCase('fr').replace(/[^\p{L}\p{N}]/gu, ''))).size;
  let score = 50;
  const strengths = [];
  const weaknesses = [];

  if (card.editorial_value === 'évidente') {
    score -= 18;
    weaknesses.push('fiche évidente, non prioritaire');
  }

  const richness = Math.min(12, Math.max(0, distinctWords - 16) * 0.6);
  score += richness;
  if (richness >= 7) strengths.push('angle bien détaillé');

  const positiveSignals = [
    [/compar(?:e|er|aison)|oppose/u, 'comparaison lisible'],
    [/étape|progression|cycle|séquence/u, 'progression structurée'],
    [/procédure|protocole|geste|installer|préparer/u, 'geste ou procédure explicite'],
    [/tableau|grille|carte|schématise|schéma/u, 'structure visuelle exploitable'],
    [/relie|distingue|décode|diagnostic|repère/u, 'relations ou diagnostic explicites'],
    [/synthèse|regroupe|plusieurs|critères/u, 'synthèse couvrante'],
  ];
  for (const [pattern, reason] of positiveSignals) {
    if (!pattern.test(lower)) continue;
    score += 2.5;
    strengths.push(reason);
  }

  const negativeSignals = [
    [/couverture/u, 7, 'couverture peu informative'],
    [/presque identique|seconde variante|variante presque/u, 5, 'variante redondante'],
    [/très dense|fiche dense|surcharge|chargée/u, 4, 'densité élevée'],
    [/sans contenu|quasi aucun|titre seul|décorative/u, 10, 'contenu trop pauvre'],
    [/illisible|confus|erreur visible|texte tronqué/u, 10, 'défaut de lisibilité signalé'],
    [/promesse automatique|miracle|garanti/u, 4, 'promesse à écarter'],
  ];
  for (const [pattern, penalty, reason] of negativeSignals) {
    if (!pattern.test(lower)) continue;
    score -= penalty;
    weaknesses.push(reason);
  }

  if (/[-—:]$/u.test(title)) {
    score -= 3;
    weaknesses.push('titre incomplet');
  }
  if (/\(\d+\)$/u.test(title)) {
    score -= 1.5;
    weaknesses.push('variante de titre non nettoyée');
  }
  if (words.length < 16) {
    score -= 4;
    weaknesses.push('description visuelle courte');
  } else if (words.length >= 22 && words.length <= 42) {
    score += 3;
    strengths.push('niveau de détail équilibré');
  } else if (words.length > 55) {
    score -= 2;
    weaknesses.push('description très longue');
  }

  return {
    score: round(score),
    strengths: unique(strengths).slice(0, 4),
    weaknesses: unique(weaknesses).slice(0, 3),
  };
}

const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf8'));
const routing = JSON.parse(fs.readFileSync(routingPath, 'utf8'));
const consolidation = JSON.parse(fs.readFileSync(consolidationPath, 'utf8'));
const review = JSON.parse(fs.readFileSync(reviewPath, 'utf8'));
const alternativeAudit = JSON.parse(fs.readFileSync(alternativeAuditPath, 'utf8'));
const complementAudit = JSON.parse(fs.readFileSync(complementAuditPath, 'utf8'));
const primaryAudit = JSON.parse(fs.readFileSync(primaryAuditPath, 'utf8'));
const postMergePrimaryAudit = JSON.parse(fs.readFileSync(postMergePrimaryAuditPath, 'utf8'));
const postMergeComplementAudit = JSON.parse(fs.readFileSync(postMergeComplementAuditPath, 'utf8'));
const postMergeFinalistAudit = JSON.parse(fs.readFileSync(postMergeFinalistAuditPath, 'utf8'));
const canonicalPathByMember = new Map();
for (const group of consolidation.groups.filter((item) => item.consolidation === 'merge-folders-later')) {
  for (const member of group.member_paths) canonicalPathByMember.set(member, group.canonical_path);
}
const reviewAngleKey = (subjectPath, angle) => `${subjectPath}\0${angle}`;
const reviewedAngleRecords = new Map();
for (const item of review.reviewed_angles) {
  const key = reviewAngleKey(canonicalPathByMember.get(item.path) ?? item.path, item.angle);
  if (!reviewedAngleRecords.has(key)) reviewedAngleRecords.set(key, []);
  reviewedAngleRecords.get(key).push(item);
}
const postMergeAngleReviews = new Map();
for (const decision of postMergeFinalistAudit.decisions) {
  const key = reviewAngleKey(decision.path, decision.angle);
  if (postMergeAngleReviews.has(key)) {
    throw new Error(`Revue de finalistes post-fusion dupliquée : ${decision.path} / ${decision.angle}`);
  }
  postMergeAngleReviews.set(key, decision);
}
const historicalReviewedAlternativeHashes = new Set(alternativeAudit.reviewed_alternative_sha256);
const postMergeAlternativeDecisions = new Map();
for (const decision of postMergeFinalistAudit.new_alternative_decisions) {
  if (postMergeAlternativeDecisions.has(decision.source_sha256)) {
    throw new Error(`Décision d’alternative post-fusion dupliquée : ${decision.source_sha256}`);
  }
  postMergeAlternativeDecisions.set(decision.source_sha256, decision);
}
const reviewedAlternativeHashes = new Set([
  ...historicalReviewedAlternativeHashes,
  ...postMergeAlternativeDecisions.keys(),
]);
const historicalReviewedComplementHashes = new Set(complementAudit.reviewed_complement_sha256);
const postMergeComplementDecisions = new Map();
for (const decision of postMergeComplementAudit.decisions) {
  if (postMergeComplementDecisions.has(decision.source_sha256)) {
    throw new Error(`Décision de complément post-fusion dupliquée : ${decision.source_sha256}`);
  }
  postMergeComplementDecisions.set(decision.source_sha256, decision);
}
const reviewedComplementHashes = new Set([
  ...historicalReviewedComplementHashes,
  ...postMergeComplementDecisions.keys(),
]);
const reviewedPrimaryHashes = new Set(primaryAudit.reviewed_primary_sha256);
for (const decision of postMergePrimaryAudit.decisions) reviewedPrimaryHashes.add(decision.selected_sha256);
const postMergePrimaryDecisions = new Map();
for (const decision of postMergePrimaryAudit.decisions) {
  if (postMergePrimaryDecisions.has(decision.path)) {
    throw new Error(`Décision principale post-fusion dupliquée : ${decision.path}`);
  }
  postMergePrimaryDecisions.set(decision.path, decision);
}
const inventoryHashes = new Set(inventory.subjects.flatMap((subject) =>
  subject.cards.map((card) => card.source_sha256)));
for (const [label, hashes] of [
  ['alternative revue', reviewedAlternativeHashes],
  ['complément revu', reviewedComplementHashes],
  ['principale revue', reviewedPrimaryHashes],
]) {
  for (const hash of hashes) {
    if (!inventoryHashes.has(hash)) throw new Error(`${label} absente de l’inventaire : ${hash}`);
  }
}
const historicalKeptAlternativeHashes = new Set(alternativeAudit.kept_alternative_sha256);
if (historicalKeptAlternativeHashes.size !== alternativeAudit.kept_alternative_sha256.length) {
  throw new Error('Empreinte dupliquée dans l’audit des alternatives');
}
const postMergeKeptAlternativeHashes = new Set(postMergeFinalistAudit.new_alternative_decisions
  .filter((decision) => decision.action === 'keep')
  .map((decision) => decision.source_sha256));
const keptAlternativeHashes = new Set([
  ...historicalKeptAlternativeHashes,
  ...postMergeKeptAlternativeHashes,
]);
const historicalRemovedComplementHashes = new Set(complementAudit.moved_to_reserve_sha256);
if (historicalRemovedComplementHashes.size !== complementAudit.moved_to_reserve_sha256.length) {
  throw new Error('Empreinte dupliquée dans l’audit des compléments');
}
const postMergeRemovedComplementHashes = new Set(postMergeComplementAudit.decisions
  .filter((decision) => decision.action === 'reserve')
  .map((decision) => decision.source_sha256));
const removedComplementHashes = new Set([
  ...historicalRemovedComplementHashes,
  ...postMergeRemovedComplementHashes,
]);
const complementPrimaryOverrides = new Map();
for (const override of complementAudit.primary_overrides) {
  if (complementPrimaryOverrides.has(override.path)) {
    throw new Error(`Correction principale dupliquée : ${override.path}`);
  }
  complementPrimaryOverrides.set(override.path, override);
}
const primaryAuditOverrides = new Map();
for (const override of primaryAudit.primary_overrides) {
  if (primaryAuditOverrides.has(override.path)) {
    throw new Error(`Correction principale dupliquée dans l’audit final : ${override.path}`);
  }
  if (complementPrimaryOverrides.has(override.path)) {
    throw new Error(`Correction principale présente dans deux audits : ${override.path}`);
  }
  primaryAuditOverrides.set(override.path, override);
}
const reviewKey = (subject, angle) => `${subject}\0${angle}`;
const reviewOverrides = new Map();
for (const override of review.overrides) {
  const key = reviewKey(override.subject, override.angle);
  if (reviewOverrides.has(key)) throw new Error(`Override de revue dupliqué : ${override.subject} / ${override.angle}`);
  reviewOverrides.set(key, override);
}
const routeByHash = new Map();
for (const route of routing.routes) {
  for (const hash of route.source_sha256 ?? []) {
    if (routeByHash.has(hash)) throw new Error(`Empreinte présente dans plusieurs routes : ${hash}`);
    routeByHash.set(hash, route);
  }
}

const eligible = inventory.subjects.filter(
  (subject) => subject.card_count > 1 && (subject.editorial_values.utile ?? 0) > 0,
);
if (eligible.length !== 421) throw new Error(`421 sujets attendus, ${eligible.length} trouvés`);

const selections = [];
const reviewedAngles = [];
const pendingReviewAngles = [];
let auditedAlternatives = 0;
let keptAlternatives = 0;
let pendingAlternatives = 0;
let auditedComplements = 0;
let pendingComplements = 0;
let movedComplements = 0;
let appliedPrimaryCorrections = 0;
let keptReplacedPrimaries = 0;
let appliedFinalPrimaryCorrections = 0;
let appliedPostMergePrimaryCorrections = 0;
const appliedPostMergeComplementHashes = new Set();
for (const subject of eligible) {
  const reviewedCards = subject.cards.map((card) => {
    const route = routeByHash.get(card.source_sha256);
    if (!route) throw new Error(`${card.source_sha256} : route absente`);
    return {
      ...card,
      source_subject: route.source_subject,
      source_label: route.label,
      route_status: route.status,
      ...scoreCard(card),
    };
  });
  const usefulCards = reviewedCards.filter((card) => card.editorial_value === 'utile');

  const byAngle = new Map();
  for (const card of usefulCards) {
    if (!byAngle.has(card.source_subject)) byAngle.set(card.source_subject, []);
    byAngle.get(card.source_subject).push(card);
  }

  const angleSelections = [];
  for (const [angle, cards] of [...byAngle.entries()].sort(([left], [right]) => compare(left, right))) {
    cards.sort((left, right) => right.score - left.score || compare(left.title, right.title));
    const automaticWinner = cards[0];
    const margin = cards.length > 1 ? round(automaticWinner.score - cards[1].score) : null;
    const automaticConfidence = cards.length === 1 ? 'unique' : margin > 5 ? 'high' : margin > 2 ? 'medium' : 'low';
    const finalists = cards.filter((card) => automaticWinner.score - card.score <= 2);
    const angleKey = reviewAngleKey(subject.path, angle);
    const angleReviewRecords = reviewedAngleRecords.get(angleKey) ?? [];
    const postMergeAngleReview = postMergeAngleReviews.get(angleKey);
    const reviewedFinalistHashes = new Set([
      ...angleReviewRecords.flatMap((item) => item.reviewed_finalist_sha256),
      ...(postMergeAngleReview?.reviewed_finalist_sha256 ?? []),
    ]);
    const reviewComplete = (angleReviewRecords.length === 1 || postMergeAngleReview)
      && finalists.every((card) => reviewedFinalistHashes.has(card.source_sha256));
    const override = reviewOverrides.get(reviewKey(subject.subject, angle));
    if (override && automaticConfidence !== 'low') {
      throw new Error(`Override hors confiance basse : ${subject.subject} / ${angle}`);
    }
    const winner = postMergeAngleReview
      ? finalists.find((card) => card.source_sha256 === postMergeAngleReview.selected_sha256)
      : override
        ? finalists.find((card) => card.source_sha256 === override.selected_sha256)
        : automaticWinner;
    if (!winner) throw new Error(`Sélection revue absente des finalistes : ${subject.subject} / ${angle}`);
    const candidateAlternatives = finalists.filter((card) => card.source_sha256 !== winner.source_sha256);
    const alternatives = candidateAlternatives.filter((card) => keptAlternativeHashes.has(card.source_sha256)
      || !reviewedAlternativeHashes.has(card.source_sha256));
    const auditedHere = automaticConfidence === 'low' && reviewComplete
      && alternativeAudit.all_alternatives_reviewed;
    if (auditedHere) {
      auditedAlternatives += candidateAlternatives.filter((card) => historicalReviewedAlternativeHashes.has(card.source_sha256)).length;
      keptAlternatives += alternatives.filter((card) => historicalKeptAlternativeHashes.has(card.source_sha256)).length;
    }
    pendingAlternatives += candidateAlternatives
      .filter((card) => !reviewedAlternativeHashes.has(card.source_sha256)).length;
    const confidence = automaticConfidence === 'low' && reviewComplete && review.all_low_confidence_angles_reviewed
      ? 'reviewed'
      : automaticConfidence;
    if (automaticConfidence === 'low') {
      const reviewItem = {
        path: subject.path,
        subject: subject.subject,
        angle,
        finalists: finalists.length,
        changed: winner.source_sha256 !== automaticWinner.source_sha256,
      };
      (reviewComplete ? reviewedAngles : pendingReviewAngles).push(reviewItem);
    }
    angleSelections.push({
      angle,
      label: winner.source_label,
      compared_cards: cards.length,
      winner,
      alternatives,
      reserve: cards.filter((card) => card.source_sha256 !== winner.source_sha256
        && !alternatives.some((alternative) => alternative.source_sha256 === card.source_sha256)),
      confidence,
      margin,
      ...(automaticConfidence === 'low' ? {
        automatic_winner_sha256: automaticWinner.source_sha256,
        review_changed: winner.source_sha256 !== automaticWinner.source_sha256,
        review_rationale: postMergeAngleReview?.rationale ?? override?.rationale ?? null,
      } : {}),
    });
  }

  const finalPrimaryOverride = primaryAuditOverrides.get(subject.path);
  if (finalPrimaryOverride) {
    const auditedAngle = angleSelections.find((angle) => [
      angle.winner,
      ...angle.alternatives,
      ...angle.reserve,
    ].some((card) => card.source_sha256 === finalPrimaryOverride.selected_sha256));
    if (!auditedAngle) throw new Error(`Correction de l’audit final absente : ${subject.subject}`);
    const selected = [auditedAngle.winner, ...auditedAngle.alternatives, ...auditedAngle.reserve]
      .find((card) => card.source_sha256 === finalPrimaryOverride.selected_sha256);
    if (selected.source_sha256 !== auditedAngle.winner.source_sha256) {
      const replaced = auditedAngle.winner;
      auditedAngle.winner = selected;
      auditedAngle.label = selected.source_label;
      auditedAngle.alternatives = auditedAngle.alternatives
        .filter((card) => card.source_sha256 !== selected.source_sha256);
      auditedAngle.reserve = [
        ...auditedAngle.reserve.filter((card) => card.source_sha256 !== selected.source_sha256),
        replaced,
      ];
      appliedFinalPrimaryCorrections += 1;
    }
  }

  const rankedWinners = angleSelections.map((angle) => angle.winner)
    .sort((left, right) => right.score - left.score || compare(left.title, right.title));
  const automaticPrimary = rankedWinners[0];
  const originalComplements = rankedWinners.slice(1);
  for (const card of originalComplements) {
    const decision = postMergeComplementDecisions.get(card.source_sha256);
    if (!decision) continue;
    if (decision.path !== subject.path) {
      throw new Error(`Complément post-fusion rattaché au mauvais sujet : ${card.source_sha256}`);
    }
    appliedPostMergeComplementHashes.add(card.source_sha256);
  }
  auditedComplements += originalComplements.filter((card) => historicalReviewedComplementHashes.has(card.source_sha256)).length;
  pendingComplements += originalComplements.filter((card) => !reviewedComplementHashes.has(card.source_sha256)).length;
  movedComplements += originalComplements.filter((card) => historicalRemovedComplementHashes.has(card.source_sha256)).length;
  const primaryOverride = complementPrimaryOverrides.get(subject.path);
  const postMergePrimaryDecision = postMergePrimaryDecisions.get(subject.path);
  const primary = postMergePrimaryDecision
    ? rankedWinners.find((card) => card.source_sha256 === postMergePrimaryDecision.selected_sha256)
    : primaryOverride
      ? rankedWinners.find((card) => card.source_sha256 === primaryOverride.selected_sha256)
      : automaticPrimary;
  if (!primary) throw new Error(`Correction principale absente : ${subject.subject}`);
  if (finalPrimaryOverride && primary.source_sha256 !== finalPrimaryOverride.selected_sha256) {
    throw new Error(`Correction de l’audit final non retenue comme principale : ${subject.subject}`);
  }
  if (primaryOverride) {
    if (!originalComplements.some((card) => card.source_sha256 === primary.source_sha256)) {
      throw new Error(`La correction principale n’était pas un complément : ${subject.subject}`);
    }
    if (removedComplementHashes.has(primary.source_sha256)) {
      throw new Error(`Correction principale aussi placée en réserve : ${subject.subject}`);
    }
    appliedPrimaryCorrections += 1;
    if (primaryOverride.keep_replaced_primary) keptReplacedPrimaries += 1;
  }
  if (postMergePrimaryDecision?.verdict === 'corrected') {
    if (primary.source_sha256 === automaticPrimary.source_sha256) {
      throw new Error(`Correction post-fusion sans changement : ${subject.path}`);
    }
    appliedPostMergePrimaryCorrections += 1;
  }
  if (postMergePrimaryDecision?.verdict === 'confirmed'
    && primary.source_sha256 !== automaticPrimary.source_sha256) {
    throw new Error(`Confirmation post-fusion qui modifie la principale : ${subject.path}`);
  }
  const primaryAngle = angleSelections.find((angle) => angle.winner.source_sha256 === primary.source_sha256);
  const complements = rankedWinners.filter((card) => card.source_sha256 !== primary.source_sha256)
    .filter((card) => {
      if (primaryOverride && card.source_sha256 === automaticPrimary.source_sha256) {
        return primaryOverride.keep_replaced_primary;
      }
      return !removedComplementHashes.has(card.source_sha256);
    });
  const rejectedSemanticWinners = rankedWinners.filter((card) => card.source_sha256 !== primary.source_sha256
    && !complements.some((complement) => complement.source_sha256 === card.source_sha256));
  const alternativeCards = angleSelections.flatMap((angle) => angle.alternatives);
  const reserveCards = [
    ...angleSelections.flatMap((angle) => angle.reserve),
    ...reviewedCards.filter((card) => card.editorial_value !== 'utile'),
    ...rejectedSemanticWinners,
  ];
  const confidences = angleSelections.map((angle) => angle.confidence);
  const confidence = confidences.includes('low') ? 'low'
    : confidences.includes('reviewed') ? 'reviewed'
      : confidences.includes('medium') || confidences.includes('unique') ? 'medium'
        : 'high';

  selections.push({
    path: subject.path,
    domain: subject.domain,
    subject: subject.subject,
    status: subject.status,
    compared_cards: reviewedCards.length,
    semantic_angles: angleSelections.length,
    confidence,
    primary,
    primary_angle: primaryAngle.angle,
    complements,
    alternatives: alternativeCards,
    reserve: reserveCards,
    angle_selections: angleSelections,
    primary_review: reviewedPrimaryHashes.has(primary.source_sha256) ? 'reviewed' : 'pending',
  });
}

const reviewedSubjects = new Set(reviewedAngles.map((angle) => angle.path));
const reviewedFinalists = reviewedAngles.reduce((sum, angle) => sum + angle.finalists, 0);
const changedAngles = reviewedAngles.filter((angle) => angle.changed).length;
const historicalReviewedFinalists = review.reviewed_angles
  .reduce((sum, item) => sum + item.reviewed_finalist_sha256.length, 0);
if (review.reviewed_angles.length !== review.scope.angles
  || historicalReviewedFinalists !== review.scope.finalists) {
  throw new Error('Manifeste historique de la revue à faible confiance incohérent');
}
if (historicalReviewedAlternativeHashes.size !== alternativeAudit.scope.alternatives) {
  throw new Error('Manifeste historique de l’audit des alternatives incohérent');
}
if (changedAngles !== review.overrides.length) {
  throw new Error(`${review.overrides.length} overrides attendus, ${changedAngles} changements appliqués`);
}
if (auditedAlternatives > alternativeAudit.scope.alternatives
  || keptAlternatives > historicalKeptAlternativeHashes.size) {
  throw new Error('L’audit historique des alternatives a été surcompté');
}
if (historicalReviewedComplementHashes.size !== complementAudit.scope.complements
  || auditedComplements > complementAudit.scope.complements) {
  throw new Error(`Périmètre de l’audit des compléments incohérent : ${auditedComplements} compléments retrouvés`);
}
if (movedComplements > historicalRemovedComplementHashes.size) {
  throw new Error(`${historicalRemovedComplementHashes.size} compléments à réserver au maximum, ${movedComplements} appliqués`);
}
if (appliedPrimaryCorrections !== complementAudit.primary_overrides.length) {
  throw new Error(`${complementAudit.primary_overrides.length} corrections principales attendues, ${appliedPrimaryCorrections} appliquées`);
}
if (appliedFinalPrimaryCorrections !== primaryAudit.primary_overrides.length) {
  throw new Error(`${primaryAudit.primary_overrides.length} corrections finales attendues, ${appliedFinalPrimaryCorrections} appliquées`);
}
if (reviewedPrimaryHashes.size < primaryAudit.scope.primary_cards) {
  throw new Error('Manifeste des principales revues incomplet');
}
if (primaryAudit.confirmed + primaryAudit.corrected !== primaryAudit.scope.primary_cards
  || primaryAudit.corrected !== primaryAudit.primary_overrides.length
  || !primaryAudit.all_primary_cards_reviewed) {
  throw new Error('Périmètre de l’audit final des principales incohérent');
}
for (const override of primaryAudit.primary_overrides) {
  const selection = selections.find((item) => item.path === override.path);
  if (!selection || selection.subject !== override.subject
    || selection.primary.source_sha256 !== override.selected_sha256) {
    throw new Error(`Correction finale non réconciliée : ${override.subject}`);
  }
}
for (const caveat of primaryAudit.retained_with_caveats) {
  const selection = selections.find((item) => item.path === caveat.path);
  if (!selection || selection.subject !== caveat.subject
    || selection.primary.source_sha256 !== caveat.sha256) {
    throw new Error(`Réserve finale non réconciliée : ${caveat.subject}`);
  }
}
if (postMergePrimaryAudit.decisions.length !== postMergePrimaryAudit.scope.subjects
  || postMergePrimaryAudit.confirmed + postMergePrimaryAudit.corrected !== postMergePrimaryAudit.scope.subjects
  || appliedPostMergePrimaryCorrections !== postMergePrimaryAudit.corrected) {
  throw new Error('Périmètre de l’audit post-fusion des principales incohérent');
}
for (const decision of postMergePrimaryAudit.decisions) {
  const selection = selections.find((item) => item.path === decision.path);
  if (!selection || selection.primary.source_sha256 !== decision.selected_sha256) {
    throw new Error(`Décision principale post-fusion non appliquée : ${decision.path}`);
  }
}
const postMergeComplementActionCounts = Object.fromEntries(
  ['keep', 'reserve', 'promoted-to-primary'].map((action) => [
    action,
    postMergeComplementAudit.decisions.filter((decision) => decision.action === action).length,
  ]),
);
if (postMergeComplementAudit.decisions.length !== postMergeComplementAudit.scope.complements
  || appliedPostMergeComplementHashes.size !== postMergeComplementAudit.scope.complements
  || new Set(postMergeComplementAudit.decisions.map((decision) => decision.path)).size !== postMergeComplementAudit.scope.subjects
  || postMergeComplementActionCounts.keep !== postMergeComplementAudit.kept
  || postMergeComplementActionCounts.reserve !== postMergeComplementAudit.moved_to_reserve
  || postMergeComplementActionCounts['promoted-to-primary'] !== postMergeComplementAudit.promoted_to_primary) {
  throw new Error('Périmètre de l’audit post-fusion des compléments incohérent');
}
for (const decision of postMergeComplementAudit.decisions) {
  const selection = selections.find((item) => item.path === decision.path);
  const expectedCards = decision.action === 'keep' ? selection?.complements
    : decision.action === 'reserve' ? selection?.reserve
      : decision.action === 'promoted-to-primary' ? [selection?.primary]
        : null;
  if (!expectedCards?.some((card) => card?.source_sha256 === decision.source_sha256)) {
    throw new Error(`Décision de complément post-fusion non appliquée : ${decision.source_sha256}`);
  }
}
if (postMergeFinalistAudit.decisions.length !== postMergeFinalistAudit.scope.angles
  || new Set(postMergeFinalistAudit.decisions.map((decision) => decision.path)).size !== postMergeFinalistAudit.scope.subjects
  || postMergeFinalistAudit.decisions.reduce(
    (sum, decision) => sum + decision.reviewed_finalist_sha256.length, 0,
  ) !== postMergeFinalistAudit.scope.finalists
  || postMergeFinalistAudit.new_alternative_decisions.length !== postMergeFinalistAudit.scope.new_alternatives) {
  throw new Error('Périmètre de l’audit post-fusion des finalistes incohérent');
}
for (const decision of postMergeFinalistAudit.decisions) {
  const selection = selections.find((item) => item.path === decision.path);
  const angle = selection?.angle_selections.find((item) => item.angle === decision.angle);
  const finalistHashes = new Set([
    angle?.winner,
    ...(angle?.alternatives ?? []),
    ...(angle?.reserve ?? []),
  ].filter(Boolean).map((card) => card.source_sha256));
  if (!angle || angle.winner.source_sha256 !== decision.selected_sha256
    || decision.reviewed_finalist_sha256.some((hash) => !finalistHashes.has(hash))) {
    throw new Error(`Revue de finalistes post-fusion non appliquée : ${decision.path} / ${decision.angle}`);
  }
}
for (const decision of postMergeFinalistAudit.new_alternative_decisions) {
  const selection = selections.find((item) => item.path === decision.path);
  const expectedCards = decision.action === 'keep' ? selection?.alternatives
    : decision.action === 'reserve' ? selection?.reserve
      : null;
  if (!expectedCards?.some((card) => card.source_sha256 === decision.source_sha256)) {
    throw new Error(`Décision d’alternative post-fusion non appliquée : ${decision.source_sha256}`);
  }
}
for (const key of reviewOverrides.keys()) {
  if (!reviewedAngles.some((item) => reviewKey(item.subject, item.angle) === key)) {
    throw new Error(`Override non appliqué : ${key.replace('\0', ' / ')}`);
  }
}

const allSelectedHashes = new Set();
for (const selection of selections) {
  for (const card of [selection.primary, ...selection.complements, ...selection.alternatives]) {
    allSelectedHashes.add(card.source_sha256);
  }
}

const counts = {
  subjects: selections.length,
  compared_cards: selections.reduce((sum, selection) => sum + selection.compared_cards, 0),
  primary_cards: selections.length,
  complement_cards: selections.reduce((sum, selection) => sum + selection.complements.length, 0),
  near_tie_alternatives: selections.reduce((sum, selection) => sum + selection.alternatives.length, 0),
  shortlist_unique_cards: allSelectedHashes.size,
  reserve_cards: selections.reduce((sum, selection) => sum + selection.reserve.length, 0),
  high_confidence_subjects: selections.filter((selection) => selection.confidence === 'high').length,
  medium_confidence_subjects: selections.filter((selection) => selection.confidence === 'medium').length,
  reviewed_confidence_subjects: selections.filter((selection) => selection.confidence === 'reviewed').length,
  low_confidence_subjects: selections.filter((selection) => selection.confidence === 'low').length,
  reviewed_angles: reviewedAngles.length,
  reviewed_finalists: reviewedFinalists,
  pending_review_angles: pendingReviewAngles.length,
  changed_after_review: changedAngles,
  confirmed_after_review: reviewedAngles.length - changedAngles,
  audited_alternatives: auditedAlternatives,
  kept_after_alternative_audit: keptAlternatives,
  pending_alternatives: pendingAlternatives,
  moved_to_reserve_after_alternative_audit: auditedAlternatives - keptAlternatives,
  audited_complements: auditedComplements,
  pending_complements: pendingComplements,
  kept_after_complement_audit: auditedComplements - movedComplements,
  moved_to_reserve_after_complement_audit: movedComplements,
  audited_post_merge_complements: appliedPostMergeComplementHashes.size,
  kept_after_post_merge_complement_audit: postMergeComplementActionCounts.keep,
  moved_to_reserve_after_post_merge_complement_audit: postMergeComplementActionCounts.reserve,
  promoted_after_post_merge_complement_audit: postMergeComplementActionCounts['promoted-to-primary'],
  primary_corrections_after_complement_audit: appliedPrimaryCorrections,
  replaced_primaries_kept_as_complements: keptReplacedPrimaries,
  audited_primary_cards: selections.filter((selection) => selection.primary_review === 'reviewed').length,
  pending_primary_cards: selections.filter((selection) => selection.primary_review === 'pending').length,
  confirmed_after_primary_audit: primaryAudit.confirmed,
  corrected_after_primary_audit: appliedFinalPrimaryCorrections,
  corrected_after_post_merge_primary_audit: appliedPostMergePrimaryCorrections,
  audited_post_merge_angles: postMergeFinalistAudit.scope.angles,
  audited_post_merge_finalists: postMergeFinalistAudit.scope.finalists,
  kept_post_merge_alternatives: postMergeKeptAlternativeHashes.size,
  reserved_post_merge_alternatives: postMergeFinalistAudit.new_alternative_decisions.length
    - postMergeKeptAlternativeHashes.size,
};

const visualSpotChecks = [
  {
    subject: 'comprendre-l-ec',
    compared: 3,
    conclusion: 'La principale, plus simple, expose immédiatement la notion ; les versions plus denses restent disponibles pour approfondir.',
  },
  {
    subject: 'stomates',
    compared: 3,
    conclusion: 'La principale rend le mécanisme lisible en trois étapes ; les variantes détaillées sont correctement conservées hors premier choix.',
  },
  {
    subject: 'ga3-et-germination',
    compared: 3,
    conclusion: 'La principale couvre la biologie générale ; les protocoles chiffrés restent des variantes à vérifier factuellement.',
  },
  {
    subject: 'terreau-coco-hydro',
    compared: 2,
    conclusion: 'La principale montre clairement le déséquilibre air-eau ; la comparaison explicite des trois systèmes reste une alternative proche.',
  },
  {
    subject: 'vpd',
    compared: 2,
    conclusion: 'La principale définit immédiatement le VPD ; la transpiration forme bien un complément distinct.',
  },
  {
    subject: 'porosite-substrat',
    compared: 2,
    conclusion: 'La granulométrie est une principale nette ; l’équilibre eau-air est correctement gardé comme complément.',
  },
  {
    subject: 'de-la-fleur-au-fruit',
    compared: 2,
    conclusion: 'La principale privilégie le cycle immédiatement lisible ; la coupe anatomique reste une alternative utile.',
  },
  {
    subject: 'echelle-de-scoville',
    compared: 2,
    conclusion: 'La principale explique les ordres de grandeur ; la version à quatre piments demeure en réserve pour contrôle factuel ultérieur.',
  },
];

if (counts.compared_cards !== 1618) throw new Error(`1 618 fiches attendues, ${counts.compared_cards} trouvées`);
if (counts.shortlist_unique_cards + counts.reserve_cards !== counts.compared_cards) {
  throw new Error('La présélection ne réconcilie pas la liste courte et la réserve.');
}

const domains = unique(selections.map((selection) => selection.domain)).map((domain) => {
  const items = selections.filter((selection) => selection.domain === domain);
  return {
    domain,
    subjects: items.length,
    cards: items.reduce((sum, item) => sum + item.compared_cards, 0),
    shortlist: new Set(items.flatMap((item) => [item.primary, ...item.complements, ...item.alternatives]).map((card) => card.source_sha256)).size,
    reviewed_confidence: items.filter((item) => item.confidence === 'reviewed').length,
    low_confidence: items.filter((item) => item.confidence === 'low').length,
  };
});

const output = {
  version: 1,
  generated: '2026-10-14',
  batch: inventory.batch,
  method: {
    scope: 'Sujets à plusieurs variantes contenant au moins une fiche utile.',
    rule: 'Une principale par sujet, un complément par angle sémantique distinct et conservation des quasi-égalités à deux points ou moins.',
    score: 'Richesse et clarté de la description issue de la revue visuelle ; bonus aux comparaisons, étapes, schémas, relations et synthèses ; pénalités aux couvertures, redondances, densité et défauts signalés.',
    limit: 'Le score ne valide ni les faits ni la qualité scientifique et ne supprime aucun fichier.',
  },
  low_confidence_review: {
    source: path.relative(root, reviewPath).replaceAll('\\', '/'),
    contact_sheets: review.scope.contact_sheets,
    subjects: reviewedSubjects.size,
    angles: reviewedAngles.length,
    finalists: reviewedFinalists,
    confirmed: reviewedAngles.length - changedAngles,
    changed: changedAngles,
    pending_angles: pendingReviewAngles.length,
    factual_validation: false,
  },
  alternative_audit: {
    source: path.relative(root, alternativeAuditPath).replaceAll('\\', '/'),
    contact_sheets: alternativeAudit.scope.contact_sheets,
    alternatives_reviewed: auditedAlternatives,
    kept: keptAlternatives,
    moved_to_reserve: auditedAlternatives - keptAlternatives,
    pending: pendingAlternatives,
    additional_winner_corrections: alternativeAudit.additional_winner_corrections,
    factual_validation: false,
  },
  complement_audit: {
    source: path.relative(root, complementAuditPath).replaceAll('\\', '/'),
    contact_sheets: complementAudit.scope.contact_sheets,
    complements_reviewed: auditedComplements,
    kept: auditedComplements - movedComplements,
    moved_to_reserve: movedComplements,
    pending: pendingComplements,
    primary_corrections: appliedPrimaryCorrections,
    replaced_primaries_kept_as_complements: keptReplacedPrimaries,
    factual_validation: false,
  },
  primary_audit: {
    source: path.relative(root, primaryAuditPath).replaceAll('\\', '/'),
    contact_sheets: primaryAudit.scope.contact_sheets,
    historical_primary_cards_reviewed: primaryAudit.scope.primary_cards,
    current_primary_cards_reviewed: counts.audited_primary_cards,
    pending: counts.pending_primary_cards,
    confirmed: primaryAudit.confirmed,
    corrected: appliedFinalPrimaryCorrections,
    retained_with_caveats: primaryAudit.retained_with_caveats.length,
    factual_validation: false,
  },
  post_merge_primary_audit: {
    source: path.relative(root, postMergePrimaryAuditPath).replaceAll('\\', '/'),
    contact_sheets: postMergePrimaryAudit.scope.contact_sheets,
    subjects_reviewed: postMergePrimaryAudit.scope.subjects,
    confirmed: postMergePrimaryAudit.confirmed,
    corrected: appliedPostMergePrimaryCorrections,
    factual_validation: false,
  },
  post_merge_complement_audit: {
    source: path.relative(root, postMergeComplementAuditPath).replaceAll('\\', '/'),
    contact_sheets: postMergeComplementAudit.scope.contact_sheets,
    subjects_reviewed: postMergeComplementAudit.scope.subjects,
    complements_reviewed: appliedPostMergeComplementHashes.size,
    kept: postMergeComplementActionCounts.keep,
    moved_to_reserve: postMergeComplementActionCounts.reserve,
    promoted_to_primary: postMergeComplementActionCounts['promoted-to-primary'],
    pending: pendingComplements,
    factual_validation: false,
  },
  post_merge_finalist_audit: {
    source: path.relative(root, postMergeFinalistAuditPath).replaceAll('\\', '/'),
    contact_sheets: postMergeFinalistAudit.scope.contact_sheets,
    subjects_reviewed: postMergeFinalistAudit.scope.subjects,
    angles_reviewed: postMergeFinalistAudit.scope.angles,
    finalists_reviewed: postMergeFinalistAudit.scope.finalists,
    new_alternatives_reviewed: postMergeFinalistAudit.scope.new_alternatives,
    kept_alternatives: postMergeKeptAlternativeHashes.size,
    moved_to_reserve: postMergeFinalistAudit.new_alternative_decisions.length
      - postMergeKeptAlternativeHashes.size,
    pending_angles: pendingReviewAngles.length,
    pending_alternatives: pendingAlternatives,
    factual_validation: false,
  },
  visual_spot_checks: visualSpotChecks,
  totals: counts,
  domains,
  subjects: selections,
};

const markdown = [
  '# Présélection des fiches A4 concurrentes',
  '',
  '> Généré par `node scripts/build-draft-card-preselection.mjs`. Ne pas modifier à la main.',
  '',
  'Cette présélection réduit les sujets à plusieurs variantes sans supprimer de brouillon. Elle juge',
  'la clarté éditoriale décrite pendant la revue visuelle, pas la vérité des affirmations. Chaque',
  'future rédaction doit encore revenir aux sources factuelles.',
  '',
  '## Méthode',
  '',
  '- une fiche **principale** par sujet ;',
  '- un **complément** quand un sous-angle sémantique distinct doit être conservé ;',
  '- une **alternative** quand deux fiches du même angle sont séparées de deux points ou moins ;',
  '- toutes les autres fiches restent en **réserve**, à leur emplacement actuel ;',
  '- bonus aux comparaisons, étapes, schémas, relations et synthèses ; pénalités aux couvertures,',
  '  redondances, densité excessive et défauts explicitement signalés.',
  '',
  '## Revue visuelle des faibles confiances',
  '',
  `${reviewedSubjects.size} sujets à faible confiance ont été revus sur ${review.scope.contact_sheets} planches :`,
  `${reviewedAngles.length} sous-angles et ${reviewedFinalists} finalistes comparés côte à côte.`,
  `${reviewedAngles.length - changedAngles} choix automatiques ont été confirmés et ${changedAngles} corrigés.`,
  `${pendingReviewAngles.length} sous-angle issu des fusions reste à comparer visuellement.`,
  'Cette passe juge la lisibilité et l’utilité éditoriale ; elle ne constitue pas une validation factuelle.',
  '',
  'Le fichier `docs/content/draft-card-preselection-review.json` conserve les arbitrages et leurs motifs.',
  '',
  '## Audit des alternatives quasi ex æquo',
  '',
  `${auditedAlternatives} alternatives ont été comparées à leur gagnante sur les mêmes ${alternativeAudit.scope.contact_sheets} planches.`,
  `${keptAlternatives} restent en liste courte pour leur apport propre ; ${auditedAlternatives - keptAlternatives} passent en réserve car elles sont surtout redondantes.`,
  `${pendingAlternatives} alternatives nouvelles restent en liste courte dans l’attente de cette comparaison.`,
  `${alternativeAudit.additional_winner_corrections} choix principal supplémentaire a été corrigé pendant cette passe.`,
  'Aucune image n’est déplacée ni supprimée.',
  '',
  'Le fichier `docs/content/draft-card-alternative-audit.json` conserve les décisions par empreinte.',
  '',
  '## Audit des compléments sémantiques',
  '',
  `${auditedComplements} compléments ont été comparés à leur fiche principale sur ${complementAudit.scope.contact_sheets} planches.`,
  `${auditedComplements - movedComplements} apportent un sous-angle, un protocole ou un cas d’usage distinct ; ${movedComplements} répétitions ou fiches trop pauvres passent en réserve.`,
  `${appliedPrimaryCorrections} fiches complémentaires deviennent principales ; ${keptReplacedPrimaries} anciennes principales restent utiles comme compléments.`,
  `${pendingComplements} compléments créés par les fusions restent à comparer.`,
  '',
  'Le fichier `docs/content/draft-card-complement-audit.json` conserve les décisions par empreinte.',
  '',
  '## Audit final des fiches principales',
  '',
  `${primaryAudit.scope.primary_cards} fiches principales ont été relues sur ${primaryAudit.scope.contact_sheets} planches.`,
  `${primaryAudit.confirmed} choix sont confirmés et ${appliedFinalPrimaryCorrections} principales faibles ont été remplacées par une variante plus informative.`,
  `Au total, en incluant la revue post-fusion ci-dessous, ${counts.audited_primary_cards} principales actuelles sont revues et ${counts.pending_primary_cards} restent à revoir.`,
  `${primaryAudit.retained_with_caveats.length} meilleure option relative reste signalée comme faible et ne doit pas inspirer un nouveau chapitre.`,
  'Aucune image n’est déplacée ni supprimée ; les anciennes principales corrigées passent en réserve.',
  '',
  'Le fichier `docs/content/draft-card-primary-audit.json` conserve les corrections et réserves par empreinte.',
  '',
  '## Revue des principales après fusion',
  '',
  `${postMergePrimaryAudit.scope.subjects} principales provisoires ont été comparées à toutes les fiches de leur dossier fusionné sur ${postMergePrimaryAudit.scope.contact_sheets} planches.`,
  `${postMergePrimaryAudit.confirmed} sont confirmées et ${appliedPostMergePrimaryCorrections} sont remplacées par une meilleure porte d’entrée générale.`,
  'Le fichier `docs/content/draft-card-post-merge-primary-audit.json` conserve chaque décision et son motif.',
  '',
  '## Revue des compléments après fusion',
  '',
  `${appliedPostMergeComplementHashes.size} compléments apparus après les fusions ont été comparés à leur principale sur ${postMergeComplementAudit.scope.contact_sheets} planches.`,
  `${postMergeComplementActionCounts.keep} restent comme angles distincts, ${postMergeComplementActionCounts.reserve} passent en réserve et ${postMergeComplementActionCounts['promoted-to-primary']} avaient déjà été promus pendant la revue des principales.`,
  `${pendingComplements} complément reste à comparer. Cette passe ne valide pas les faits scientifiques ni les chiffres.`,
  'Le fichier `docs/content/draft-card-post-merge-complement-audit.json` conserve chaque décision par empreinte.',
  '',
  '## Revue finale des concurrents après fusion',
  '',
  `${postMergeFinalistAudit.scope.finalists} fiches finalistes du sujet goutte-à-goutte ont été comparées sur une planche.`,
  'La principale centrée sur le placement et la diffusion au niveau des racines est confirmée ; la variante jardin déjà retenue reste utile et la nouvelle variante redondante passe en réserve.',
  `${pendingReviewAngles.length} sous-angle et ${pendingAlternatives} alternative restent à comparer après fusion.`,
  'Le fichier `docs/content/draft-card-post-merge-finalist-audit.json` conserve les arbitrages et leur motif.',
  '',
  '### Contrôles visuels initiaux',
  '',
  '| Sujet | Fiches rouvertes | Conclusion |',
  '| --- | ---: | --- |',
  ...visualSpotChecks.map((item) => `| \`${item.subject}\` | ${item.compared} | ${item.conclusion} |`),
  '',
  '## Résultat',
  '',
  '| Mesure | Total |',
  '| --- | ---: |',
  `| Sujets présélectionnés | ${counts.subjects} |`,
  `| Fiches comparées | ${counts.compared_cards.toLocaleString('fr-FR')} |`,
  `| Fiches principales | ${counts.primary_cards} |`,
  `| Compléments sémantiques | ${counts.complement_cards} |`,
  `| Alternatives quasi ex æquo | ${counts.near_tie_alternatives} |`,
  `| Liste courte unique | ${counts.shortlist_unique_cards} |`,
  `| Réserve | ${counts.reserve_cards} |`,
  `| Confiance haute / moyenne / revue / basse | ${counts.high_confidence_subjects} / ${counts.medium_confidence_subjects} / ${counts.reviewed_confidence_subjects} / ${counts.low_confidence_subjects} |`,
  `| Sous-angles confirmés / corrigés après revue | ${counts.confirmed_after_review} / ${counts.changed_after_review} |`,
  `| Sous-angles à revoir après fusion | ${counts.pending_review_angles} |`,
  `| Alternatives conservées / passées en réserve | ${counts.kept_after_alternative_audit} / ${counts.moved_to_reserve_after_alternative_audit} |`,
  `| Compléments audités / conservés / passés en réserve | ${counts.audited_complements} / ${counts.kept_after_complement_audit} / ${counts.moved_to_reserve_after_complement_audit} |`,
  `| Compléments post-fusion conservés / passés en réserve / promus | ${counts.kept_after_post_merge_complement_audit} / ${counts.moved_to_reserve_after_post_merge_complement_audit} / ${counts.promoted_after_post_merge_complement_audit} |`,
  `| Alternatives / compléments à revoir après fusion | ${counts.pending_alternatives} / ${counts.pending_complements} |`,
  `| Sous-angles / alternatives encore à revoir après fusion | ${counts.pending_review_angles} / ${counts.pending_alternatives} |`,
  `| Principales corrigées pendant l’audit des compléments | ${counts.primary_corrections_after_complement_audit} |`,
  `| Principales actuelles revues / à revoir | ${counts.audited_primary_cards} / ${counts.pending_primary_cards} |`,
  `| Principales corrigées après fusion | ${counts.corrected_after_post_merge_primary_audit} |`,
  '',
  '## Répartition par domaine',
  '',
  '| Domaine | Sujets | Fiches | Liste courte | Revue | Confiance basse |',
  '| --- | ---: | ---: | ---: | ---: | ---: |',
  ...domains.map((domain) => `| \`${domain.domain}\` | ${domain.subjects} | ${domain.cards} | ${domain.shortlist} | ${domain.reviewed_confidence} | ${domain.low_confidence} |`),
  '',
  '## Présélection exhaustive',
  '',
];

for (const domain of domains) {
  markdown.push(`### ${domain.domain}`, '');
  markdown.push('| Sujet | Fiches | Principale | Compléments | Alternatives | Confiance | Motif principal |');
  markdown.push('| --- | ---: | --- | --- | --- | --- | --- |');
  for (const selection of selections.filter((item) => item.domain === domain.domain)) {
    const complements = selection.complements.map((card) => card.title).join(' ; ') || '—';
    const alternatives = selection.alternatives.map((card) => card.title).join(' ; ') || '—';
    const reasons = [
      ...selection.primary.strengths,
      ...selection.primary.weaknesses.map((reason) => `réserve : ${reason}`),
    ].slice(0, 3).join(' · ') || 'meilleur équilibre relatif du groupe';
    markdown.push(`| \`${markdownCell(selection.subject)}\` | ${selection.compared_cards} | ${markdownCell(selection.primary.title)} | ${markdownCell(complements)} | ${markdownCell(alternatives)} | ${selection.confidence} | ${markdownCell(reasons)} |`);
  }
  markdown.push('');
}

const jsonText = `${JSON.stringify(output, null, 2)}\n`;
const markdownText = `${markdown.join('\n').trimEnd()}\n`;

function writeOrCheck(filePath, expected) {
  if (check) {
    if (!fs.existsSync(filePath) || fs.readFileSync(filePath, 'utf8') !== expected) {
      throw new Error(`${path.relative(root, filePath)} est absent ou périmé`);
    }
    return;
  }
  fs.writeFileSync(filePath, expected, 'utf8');
}

writeOrCheck(jsonOutput, jsonText);
writeOrCheck(markdownOutput, markdownText);
console.log(`${check ? 'Vérifié' : 'Généré'} : ${counts.compared_cards} fiches → ${counts.shortlist_unique_cards} en liste courte, ${counts.reserve_cards} en réserve.`);
