export interface SortDraftCardsOptions {
  manifest?: string;
  descriptions?: string;
  routing?: string;
  source?: string;
  target: string;
  batch?: string;
  report?: string;
  apply?: boolean;
  details?: boolean;
  help?: boolean;
}

export interface SortOperation {
  sha256: string;
  source_file: string;
  image_source: string;
  image_target: string;
  description_source: string;
  description_target: string;
  target_directory: string;
  target_domain: string;
  target_subject: string;
  target_exists: boolean;
  status: string;
}

export interface SortPlan {
  version: number;
  mode: 'dry-run' | 'apply';
  batch: string;
  manifest: string | null;
  source_root: string;
  target_root: string;
  descriptions_directory: string;
  routing: string;
  totals: {
    input_entries: number;
    matched_descriptions: number;
    planned_images: number;
    classified: number;
    unclassified: number;
    subjects: number;
    existing_subjects: number;
    new_subjects: number;
    out_of_plan: number;
  };
  domains: Array<{ domain: string; cards: number; subjects: number; new_subjects: number }>;
  subjects: Array<{
    domain: string;
    subject: string;
    cards: number;
    target_exists: boolean;
    statuses: string[];
  }>;
  operations: SortOperation[];
}

export function parseArgs(argv: string[]): SortDraftCardsOptions;
export function buildSortPlan(options: SortDraftCardsOptions): Promise<SortPlan>;
export function applySortPlan(plan: SortPlan): Promise<void>;
export function main(argv?: string[]): Promise<void>;
