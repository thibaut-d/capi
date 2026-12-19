export type LimitResult = 'invalid' | 'unknown' | 'within' | 'over' | 'unset';

/** Les limites et estimations personnelles sont facultatives. Une saisie vide ne vaut jamais zéro. */
export function compareLimit(limit: string, estimate: string): LimitResult {
  const parse = (input: string) => {
    const value = input.trim().replace(',', '.');
    if (!value) return null;
    return /^\d+(?:\.\d+)?$/.test(value) ? Number(value) : NaN;
  };
  const max = parse(limit);
  const cost = parse(estimate);
  if ((max !== null && !Number.isFinite(max)) || (cost !== null && !Number.isFinite(cost))) return 'invalid';
  if (max === null) return 'unset';
  if (cost === null) return 'unknown';
  return cost > max ? 'over' : 'within';
}
