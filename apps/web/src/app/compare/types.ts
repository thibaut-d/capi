import type { LocalizedText, VarietyIndexEntry } from '@capi/content';

export type CompareData = VarietyIndexEntry & {
  image?: { src: string; alt: LocalizedText; width: number; height: number; credit?: { label: LocalizedText; href?: string; title?: LocalizedText } };
  scovilleShu?: { range: [number, number]; basis: string };
  sources: { title: string; url: string }[];
};
