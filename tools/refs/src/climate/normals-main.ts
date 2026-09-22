// Entrée en ligne de commande des normales : tsx src/climate/normals-main.ts fr|de|uk|ca [--list] [--out chemin] [--dept 06,75]
// ou ghcn --country US [--only Ville] [--list] [--out chemin] [--synoptic=off] (scripts `normals:fr`, `normals:de`,
// `normals:uk`, `normals:ca` et `normals:ghcn` de package.json). `--synoptic=off` (ou `--synoptic off`) : voie
// quotidienne seule, ancien comportement. La logique est dans normals-cli.ts et normals-ghcn.ts.
import { runCa, runDe, runFr, runUk, type Options } from './normals-cli';
import { runGhcn } from './normals-ghcn';

const args = process.argv.slice(2);
const flag = (name: string): string | undefined => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const country = args[0];
const out = flag('--out'), dept = flag('--dept'), ghcnCountry = flag('--country'), only = flag('--only');
const synoptic = !(args.includes('--synoptic=off') || flag('--synoptic') === 'off');
const options: Options = { list: args.includes('--list'), ...(out !== undefined ? { out } : {}), ...(dept !== undefined ? { depts: dept.split(',') } : {}) };
if (country === 'fr') runFr(options);
else if (country === 'de') runDe(options);
else if (country === 'uk') runUk(options);
else if (country === 'ca') runCa(options);
else if (country === 'ghcn' && ghcnCountry !== undefined) runGhcn({ ...options, country: ghcnCountry, synoptic, ...(only !== undefined ? { only } : {}) });
else { console.error('usage : tsx src/climate/normals-main.ts fr|de|uk|ca [--list] [--out chemin] [--dept 06,75] | ghcn --country XX [--only Ville] [--list] [--out chemin] [--synoptic=off]'); process.exit(2); }
