import { defineConfig } from 'vitest/config';
// Plusieurs tests chargent tout le contenu réel (600 pages et plus, 1 500 fiches) : le délai par défaut
// de 5 s ne suffit plus quand la machine est chargée. 30 s laisse une marge sans masquer une boucle.
export default defineConfig({ test: { include: ['test/**/*.test.ts'], testTimeout: 30_000 } });
