import { defineConfig } from 'vitest/config';

// vitest.workspace.ts is deprecated in Vitest 3; projects are declared here instead.
// The apps/* glob stays empty until apps/web exists (later task) — globs tolerate no match.
export default defineConfig({
  test: {
    maxWorkers: 2,
    minWorkers: 1,
    projects: ['packages/*/vitest.config.ts', 'tools/*/vitest.config.ts', 'apps/*/vitest.config.ts'],
  },
});
