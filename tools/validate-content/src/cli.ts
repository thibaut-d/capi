import { existsSync } from 'node:fs';
import { loadContent, loadRefs } from '@capi/content/node';
import { validateContent } from './validate';
const imagesRoot = new URL('../../../apps/web/public/images/varieties/', import.meta.url);
const { errors, warnings } = validateContent(loadContent(), { imageExists: (p) => existsSync(new URL(p, imagesRoot)), refs: loadRefs() });
for (const w of warnings) console.warn('avertissement :', w);
for (const e of errors) console.error('erreur :', e);
console.log(`${errors.length} erreur(s), ${warnings.length} avertissement(s)`);
process.exit(errors.length ? 1 : 0);
