import { z } from 'zod';

export type Open<K extends string> = K | (string & {});

export const openEnum = <K extends string>(known: readonly K[]) => {
  void known; // conservé pour la signature/documentation ; la validation se limite à une chaîne non vide
  return z.string().min(1).max(60) as unknown as z.ZodType<Open<K>>;
};

export const isKnown = <K extends string>(known: readonly K[], v: string): v is K =>
  (known as readonly string[]).includes(v);
