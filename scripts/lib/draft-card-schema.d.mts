export const FORMATS: ReadonlySet<string>;
export const CHARTERS: ReadonlySet<string>;
export const FAMILIES: ReadonlySet<string>;
export const BLOCKS: ReadonlySet<string>;
export const VERDICTS: ReadonlySet<string>;
export const EDITORIAL_VALUES: ReadonlySet<string>;
export const TARGET_KINDS: ReadonlySet<string>;
export const TARGET_DOMAINS: ReadonlySet<string>;
export const REQUIRED: readonly string[];

export function validateDraftCard(card: unknown, filename?: string): string[];
