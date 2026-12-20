import { join } from 'node:path';

// Les exports demandés explicitement restent en place. Les captures ordinaires
// suivent le rapport de cette exécution, indépendamment du dossier de travail.
export const captureDirectory = process.env.CAPTURES_DIR
  ?? join(process.env.CAPI_REPORT_DIR ?? 'test-results', 'captures');
