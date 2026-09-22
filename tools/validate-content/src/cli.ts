import { existsSync, readFileSync } from 'node:fs';
import { loadContent, loadRefs } from '@capi/content/node';
import { webpSize } from './webp-size';
import { validateContent } from './validate';

const imagesRoot = new URL('../../../apps/web/public/images/varieties/', import.meta.url);
const fileUrl = (p: string) => new URL(p, imagesRoot);
const imageExists = (p: string) => existsSync(fileUrl(p));
// Dimensions réelles du WebP : elles alimentent width/height des <img>, donc le CLS. Lues sans
// dépendance (l'en-tête RIFF suffit) ; un format inconnu ne dit rien plutôt que de mentir.
const imageSize = (p: string) => (imageExists(p) ? webpSize(readFileSync(fileUrl(p))) : undefined);

const { errors, warnings, coverage } = validateContent(loadContent(), { imageExists, imageSize, refs: loadRefs() });
for (const w of warnings) console.warn('avertissement :', w);
for (const e of errors) console.error('erreur :', e);
console.log(`couverture i18n : ${coverage.texts} textes, ${coverage.withoutEnglish} sans anglais`);
console.log(`${errors.length} erreur(s), ${warnings.length} avertissement(s)`);
process.exit(errors.length ? 1 : 0);
