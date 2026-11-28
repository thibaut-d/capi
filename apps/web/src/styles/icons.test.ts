// Chaque picto que le contenu peut citer (ICON_NAMES, validé par Zod) a sa règle CSS et son fichier SVG.
// Sans règle, le masque manque et le picto s'affiche en carré noir plein (audit du 2026-11-28).
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ICON_NAMES } from '@capi/content/schemas';

const here = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(resolve(here, 'global.css'), 'utf8');

/** Pour chaque nom, l'URL du masque déclarée par la règle qui le cite (sélecteurs groupés compris). */
const rules = new Map<string, string>();
for (const match of css.matchAll(/((?:\[data-icon='[a-z0-9-]+'\](?:,\s*)?)+)\s*\{([^}]*)\}/g)) {
  const url = /--icon:\s*url\('([^']+)'\)/.exec(match[2] ?? '')?.[1];
  if (!url) continue;
  for (const name of (match[1] ?? '').matchAll(/'([a-z0-9-]+)'/g)) if (name[1]) rules.set(name[1], url);
}

describe('pictogrammes du contenu', () => {
  it.each(ICON_NAMES)('%s a une règle CSS et un SVG présent', (name) => {
    const url = rules.get(name);
    expect(url, `aucune règle [data-icon='${name}'] dans global.css`).toBeDefined();
    expect(existsSync(resolve(here, url!)), `${url} introuvable`).toBe(true);
  });
});
