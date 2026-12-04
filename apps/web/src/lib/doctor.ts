// « Qu'est-ce que tu vois ? » (Plant Doctor, écran d'entrée) : de quoi rendre les groupes et leurs
// symptômes à partir de `doctor/entry.json`. Un symptôme qui a une cible est un lien (parcours ou page),
// les autres disent « En préparation ». Fonctions pures, testées.
import { pick, type DoctorEntry, type Lang } from '@capi/content';

export type DoctorSymptomView = { id: string; label: string; href?: string; image?: string };
export type DoctorGroupView = { id: string; title: string; image?: string; symptoms: DoctorSymptomView[] };

/** L'adresse d'une cible : un parcours vit sous `/guide/<id>/`, une page sous `/guide/page/<id>/` (barre finale du site). */
export const doctorTargetHref = (target: string, lang: string, pathIds: ReadonlySet<string>): string =>
  pathIds.has(target) ? `/${lang}/guide/${target}/` : `/${lang}/guide/page/${target}/`;

/** Les groupes dans l'ordre du fichier, textes dans la langue demandée (repli français). */
export function doctorGroups(entry: DoctorEntry, lang: Lang, pathIds: ReadonlySet<string>): DoctorGroupView[] {
  return entry.groups.map((group) => ({
    id: group.id,
    title: pick(group.title, lang),
    ...(group.image ? { image: group.image } : {}),
    symptoms: group.symptoms.map((symptom) => ({
      id: symptom.id,
      label: pick(symptom.label, lang),
      ...(symptom.target ? { href: doctorTargetHref(symptom.target, lang, pathIds) } : {}),
      ...(symptom.image ? { image: symptom.image } : {}),
    })),
  }));
}
