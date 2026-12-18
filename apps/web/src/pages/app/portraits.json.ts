import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { t } from '../../i18n/ui';
import { imageCreditOf } from '../../lib/fiche';
import { cardImageUrls, type Portrait } from '../../lib/variety-card';

// Seules les références sont pré-cachées. Les images suivent le cache borné du catalogue.
export const GET: APIRoute = async () => {
  const images = new Map((await getCollection('images')).map(({ data }) => [data.path, data]));
  const portraits: Record<string, Portrait> = {};
  const fr = t('fr');
  const en = t('en');
  for (const { data } of await getCollection('varieties')) {
    const entry = data.images?.hero && images.get(data.images.hero);
    if (!entry) continue;
    const { full, thumb } = cardImageUrls(entry);
    portraits[data.id] = {
      src: thumb ?? full,
      alt: entry.alt,
      credit: { fr: imageCreditOf(entry, fr).label, en: imageCreditOf(entry, en).label },
    };
  }
  return Response.json(portraits);
};
