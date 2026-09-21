// `tsx scripts/build-css.ts` écrit dist/tokens.css ; `--check` régénère en mémoire et compare au
// fichier commité, code de sortie 1 s'il diffère (gate : `pnpm build:tokens`).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { theme } from '../src/index';
import { toCssVariables } from '../src/css';

const out = new URL('../dist/tokens.css', import.meta.url);
const css = toCssVariables(theme);

if (process.argv.includes('--check')) {
  const current = existsSync(out) ? readFileSync(out, 'utf8') : '';
  if (current !== css) {
    console.error('tokens.css diffère des jetons : lancer `pnpm --filter @capi/tokens build` et commiter dist/tokens.css');
    process.exit(1);
  }
  console.log('tokens.css à jour');
} else {
  mkdirSync(new URL('../dist/', import.meta.url), { recursive: true });
  writeFileSync(out, css);
  console.log('tokens.css écrit');
}
