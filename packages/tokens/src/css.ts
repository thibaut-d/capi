import type { Theme } from './index';

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());

function flatten(obj: Record<string, unknown>, prefix: string, out: string[]): void {
  for (const [k, v] of Object.entries(obj)) {
    const name = `${prefix}-${kebab(k)}`;
    if (typeof v === 'object' && v !== null) flatten(v as Record<string, unknown>, name, out);
    else out.push(`  ${name}: ${String(v)};`);
  }
}

export function toCssVariables(theme: Theme): string {
  const lines: string[] = [];
  flatten(theme as unknown as Record<string, unknown>, '-', lines);
  return `:root {\n${lines.join('\n')}\n}\n`;
}
