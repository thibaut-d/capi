import type { Lang } from '@capi/content';
export const ui = {
  fr: { siteName: 'Capi', varieties: 'Variétés', guide: 'Guide', scoresPlant: 'Le piment', scoresCulture: 'La culture', plant: 'La plante', fruit: 'Les fruits', taste: 'Goût et arômes', tips: 'Conseils', strengths: 'Points forts', weaknesses: 'Points faibles', height: 'Hauteur', days: 'Jours avant fruits', pot: 'Pot minimum', app: 'Mon jardin', outOf: '/5', soon: 'Bientôt', paths: 'Parcours', search: 'Recherche', searchPlaceholder: 'Chercher une variété ou une page' },
  en: { siteName: 'Capi', varieties: 'Varieties', guide: 'Guide', scoresPlant: 'The pepper', scoresCulture: 'Growing', plant: 'The plant', fruit: 'Fruits', taste: 'Taste and aromas', tips: 'Tips', strengths: 'Strengths', weaknesses: 'Weaknesses', height: 'Height', days: 'Days to fruit', pot: 'Minimum pot', app: 'My garden', outOf: '/5', soon: 'Coming soon', paths: 'Paths', search: 'Search', searchPlaceholder: 'Search a variety or a page' },
} as const satisfies Record<'fr' | 'en', Record<string, string>>;
export const t = (lang: Lang) => (key: keyof (typeof ui)['fr']): string => (ui as Record<string, Record<string, string>>)[lang]?.[key] ?? ui.fr[key];
