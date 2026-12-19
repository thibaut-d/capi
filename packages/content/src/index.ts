// Entrée navigateur de @capi/content : aucune lecture de fichiers, rien de Node. Ce que l'app et
// les pages Astro importent : `pick`, `LANGS`, les types et l'index léger. Le chargeur qui lit
// packages/content par le système de fichiers vit dans `@capi/content/node` (outils et tests).
import type { Lang, LocalizedText } from '../schemas/common';
import type { Crop } from '../schemas/crop';
import type { Variety } from '../schemas/variety';
import type { Page } from '../schemas/page';
import type { Path } from '../schemas/path';
import type { Chapter } from '../schemas/chapter';
import type { GlossaryTerm } from '../schemas/glossary';
import type { ImageEntry } from '../schemas/images';
import type { Thing } from '../schemas/thing';
import type { Organism } from '../schemas/organism';
import type { SetupModel } from '../schemas/setup-model';
import type { DoctorEntry, DoctorGroup, DoctorSymptom } from '../schemas/doctor';

import type { PublishedFamily } from '../schemas/family';

export type Content = { families?: PublishedFamily[]; crops: Crop[]; varieties: Variety[]; pages: Page[]; paths: Path[]; glossary: GlossaryTerm[]; images: ImageEntry[]; setups: SetupModel[]; things: Thing[]; organisms: Organism[]; doctor: DoctorEntry[]; chapters: Chapter[] };
export const pick = (text: LocalizedText, lang: Lang): string => text[lang] ?? text.fr;
export type { Lang, LocalizedText, Variety, Page, Path, Chapter, GlossaryTerm, Crop, ImageEntry, SetupModel, Thing, Organism, DoctorEntry, DoctorGroup, DoctorSymptom };
export { LANGS, localizedText } from '../schemas/common';
export { buildVarietyIndex, packVarietyIndex, unpackVarietyIndex, type Family, type VarietyIndexEntry } from './index-light';
