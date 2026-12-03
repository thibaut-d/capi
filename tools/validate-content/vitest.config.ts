import { defineConfig } from 'vitest/config';
// Les tests lisent le contenu réel : 1,3 s seul, plus de 5 s quand tous les paquets tournent en parallèle.
export default defineConfig({ test: { include: ['test/**/*.test.ts'], testTimeout: 30_000 } });
