// Importe les sorties relues du générateur, sans remplacer les photos existantes.
// Usage : node scripts/import-variety-illustrations.mjs <plan.json> <generated.json>
// generated.json contient { id, path } : path est le PNG original, jamais un asset public.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { limitImages } from './lib/dev-lock.mjs';
const require = createRequire(new URL('../apps/web/package.json', import.meta.url));
const sharp = require('sharp');
await limitImages(sharp);

const [planFile, generatedFile] = process.argv.slice(2);
if (!planFile || !generatedFile) throw new Error('Usage : <plan.json> <generated.json>');
const plan = JSON.parse(await fs.readFile(planFile, 'utf8'));
const generated = JSON.parse(await fs.readFile(generatedFile, 'utf8'));
const manifestFile = 'packages/content/images.json';
const manifest = JSON.parse(await fs.readFile(manifestFile, 'utf8'));
let todo = await fs.readFile('TODO-IMAGES.md', 'utf8');

for (const output of generated) {
  const task = plan.find((entry) => entry.id === output.id);
  if (!task || !output.path) throw new Error(`Plan ou original absent : ${output.id}`);
  if (output.prompt !== task.prompt) throw new Error(`La sortie ne correspond pas au prompt relu : ${output.id}`);
  const relative = task.path;
  if (relative !== `${task.id}/hero-illustration.webp`) throw new Error(`Chemin inattendu : ${relative}`);
  const target = path.join('apps/web/public/images/varieties', relative);
  const varietyFile = `packages/content/varieties/${task.id}.json`;
  const variety = JSON.parse(await fs.readFile(varietyFile, 'utf8'));
  if (variety.images?.hero && variety.images.hero !== relative) {
    throw new Error(`Photo existante conservée : ${varietyFile}`);
  }
  const existing = manifest.find((entry) => entry.path === relative);
  if (!existing || (existing.license === 'generated' && existing.prompt !== task.prompt && output.prompt === task.prompt)) {
    try {
      await fs.access(target);
      if (!existing) throw new Error(`Image existante non enregistrée : ${target}`);
    } catch (error) { if (error.code !== 'ENOENT') throw error; }
    await fs.mkdir(path.dirname(target), { recursive: true });
    const result = await sharp(output.path).resize({ width: 960, height: 1200, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80 }).toFile(target);
    const metadata = { path: relative, alt: task.alt, license: 'generated', author: 'Brindilo',
      prompt: task.prompt, width: result.width, height: result.height };
    if (existing) Object.assign(existing, metadata);
    else manifest.push(metadata);
  } else if (existing.prompt !== task.prompt) {
    throw new Error(`Prompt différent pour une image déjà importée : ${relative}`);
  }
  if (existing) existing.alt = task.alt;
  variety.images = { ...variety.images, hero: relative };
  await fs.writeFile(varietyFile, `${JSON.stringify(variety, null, 2)}\n`);
  const heading = `### ${relative}\n- Statut : todo`;
  todo = todo.replace(heading, `### ${relative}\n- Statut : done`);
  console.log(`${task.id} : image importée`);
}
await fs.writeFile(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
await fs.writeFile('TODO-IMAGES.md', todo);
