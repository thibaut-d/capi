import { run } from './climate/build';
process.exit(run(process.argv.includes('--check')));
