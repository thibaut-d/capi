// Crée les dossiers sources/guide/varietes/<slug>/ des lignées relevées dans les catalogues des
// semenciers-producteurs et absentes du projet (TODO chantier 2, étape 5), avec un sources.md
// minimal mais réel : une entrée par fiche produit ouverte par le relevé (URL, date, prix, espèce,
// SHU et stabilité tels qu'annoncés — niveau D). Ne touche jamais à un dossier existant.
//   node scripts/build-catalogue-source-folders.mjs [--min N]   (N = semenciers minimum, défaut 3)
import fs from 'node:fs';
import path from 'node:path';

const min = Number(process.argv[process.argv.indexOf('--min') + 1]) || 1;   // décision du 2026-09-20 : une fiche pour toutes les lignées, la priorité suit le nombre de producteurs
const L = JSON.parse(fs.readFileSync('docs/content/seed-catalogues-lineages.json', 'utf8'));
const cat = JSON.parse(fs.readFileSync('docs/content/seed-catalogues.json', 'utf8'));
const SUP = Object.fromEntries(JSON.parse(fs.readFileSync('docs/content/suppliers.json', 'utf8')).suppliers.map((s) => [s.id, s]));
SUP.pepperworld = SUP.pepperworld;
const COUNTRY = { FI: 'Finlande', SE: 'Suède', UK: 'Royaume-Uni', IE: 'Irlande', FR: 'France', ES: 'Espagne', DE: 'Allemagne', CH: 'Suisse', IT: 'Italie', BE: 'Belgique', NL: 'Pays-Bas', DK: 'Danemark', CZ: 'Tchéquie', PL: 'Pologne' };
const STAB = { f1: 'hybride F1', selection: 'sélection en cours', unstable: 'instable', landrace: 'type traditionnel / heirloom', stable: 'population fixée' };
const slugify = (k) => k.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const tc = (s) => s.replace(/\b([a-z])/g, (c) => c.toUpperCase()).replace(/\b(De|Da|Del|Di)\b/g, (m) => m.toLowerCase()).replace(/Numex/g, 'NuMex').replace(/\bCgn\b/g, 'CGN').replace(/\bKs\b/g, 'KS');

// Le relevé précède certaines fusions. Ne pas recréer un ancien dossier ni
// attribuer à une seule lignée un nom commun à plusieurs sélections.
const ids = JSON.parse(fs.readFileSync('docs/content/variety-ids.json', 'utf8')).ids;
const reserved = new Set([
  ...Object.values(ids).flatMap(entry => entry.aliases ?? []),
  ...JSON.parse(fs.readFileSync('docs/content/varieties-excluded.json', 'utf8')).names.map(entry => entry.slug),
]);
let created = 0, skipped = 0;
for (const r of L.lineages) {
  if (r.known === 'form' || r.supplierCount < min) continue;   // les formes vont dans la fiche parente
  const slug = slugify(r.key);
  if (reserved.has(slug)) { skipped++; continue; }
  if (r.known === 'id' && r.id !== slug) continue;              // même lignée qu'un identifiant écrit autrement : pas de doublon
  const dir = path.join('sources/guide/varietes', slug);
  if (fs.existsSync(dir)) { skipped++; continue; }
  const name = tc(r.key);
  const species = Object.entries(r.items.reduce((a, i) => { if (i.species) a[i.species] = (a[i.species] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);
  const shu = [...new Set(r.items.map((i) => i.shuText).filter(Boolean))];
  const stab = [...new Set(r.items.map((i) => i.stabilityHint).filter(Boolean))];
  const forms = r.forms.length ? ` Formes vendues : ${r.forms.join(', ')}.` : '';
  const prio = r.supplierCount >= 3 ? '**Priorité 1 — courante** (≥ 3 producteurs)' : r.supplierCount === 2 ? '**Priorité 2 — spécialité** (2 producteurs)' : '**Priorité 3 — rare ou spécialité d’un seul producteur** (à rédiger après les courantes)';
  const lines = [`# Sources — ${slug}`, '',
    `**${name}** — lignée relevée le ${cat.updated} dans les catalogues de **${r.supplierCount} semenciers-producteurs** (relevé automatique des flux et pages produit, chantier 2 ; [seed-catalogues-notes.md](../../../docs/content/seed-catalogues-notes.md)). ${prio}.${forms}`,
    `Espèce annoncée : ${species.length ? species.map(([s, n]) => `*C. ${s}* (${n})`).join(', ') : 'non annoncée'} — à confirmer. SHU annoncés : ${shu.length ? shu.slice(0, 4).join(' · ') : 'aucun'} (chiffres vendeurs, niveau D). Stabilité annoncée : ${stab.length ? stab.map((s) => STAB[s] || s).join(', ') : 'rien de lisible'}.`,
    '', `**Aucune source indépendante lue pour l'instant** : fiche courte assumée (structure § 0.1) ; la recherche v2 ([variety-research-v2.md](../../../docs/content/prompts/variety-research-v2.md)) complétera identité, traits et observations.`,
    '', '## Fiches produit des semenciers (ouvertes par le relevé)'];
  for (const it of r.items.sort((a, b) => a.supplier.localeCompare(b.supplier))) {
    const s = SUP[it.supplier] || { name: it.supplier, country: '' };
    const take = [it.price ? `prix ${it.price}` : null, it.species ? `espèce annoncée *C. ${it.species}*` : null, it.shuText ? `« ${it.shuText} »` : null, it.stabilityHint ? STAB[it.stabilityHint] : null, it.form ? `forme « ${it.form} »` : null].filter(Boolean).join(' · ') || 'nom et disponibilité seulement';
    lines.push(`- [${it.name}](${it.url}) — ${s.name}, ${COUNTRY[s.country] || s.country || '?'}, fiche semence${it.supplier === 'pepperworld' ? ' (page de liste archivée, Wayback 2025-10)' : ''}`,
      `  · Droits : **inspiration seule** (© ${s.name})`, `  · Pages : « Identité », « Où trouver des graines »`, `  · Ce qu'on y prend : ${take} (lu par script le ${cat.updated}).`);
  }
  lines.push('', '## À compléter', '- Sources indépendantes (B/C : institut, cahier des charges, Pepperfriends, NMSU) et obtenteur si connu.', "- Observations pour les fichiers de preuves (goût, précocité, petit pot, taillé court).", '');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'sources.md'), lines.join('\n'));
  fs.writeFileSync(path.join(dir, 'readme.md'), `# ${slug}\n\n0 fiche(s) brouillon. Contenu attendu de la fiche variété finale : voir docs/content/variety-card-structure.md.\n\n*Aucune fiche brouillon pour cette page.*\n`);
  created++;
}
console.log(`${created} dossiers créés, ${skipped} existaient déjà (seuil ${min} semenciers)`);
