import { mkdirSync, writeFileSync } from 'node:fs';
import { theme } from '../src/index';
import { toCssVariables } from '../src/css';

mkdirSync(new URL('../dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('../dist/tokens.css', import.meta.url), toCssVariables(theme));
console.log('tokens.css écrit');
