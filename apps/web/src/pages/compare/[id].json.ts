import { getCollection } from 'astro:content';
import type { APIRoute, GetStaticPaths } from 'astro';
import { buildVarietyIndex } from '@capi/content';
import type { CompareData } from '../../app/compare/types';
import { t } from '../../i18n/ui';
import { imageCreditOf } from '../../lib/fiche';

// La provenance dans les deux langues : l'île de comparaison choisit au rendu.
const creditIn = (image: Parameters<typeof imageCreditOf>[0]) => {
  const fr = imageCreditOf(image, t('fr'));
  const en = imageCreditOf(image, t('en'));
  return { label: { fr: fr.label, en: en.label }, ...(fr.href ? { href: fr.href, title: { fr: fr.title!, en: en.title! } } : {}) };
};

export const getStaticPaths = (async () => {
  const varieties = (await getCollection('varieties')).map((entry) => entry.data);
  const crops = (await getCollection('crops')).map((entry) => entry.data);
  const images = (await getCollection('images')).map((entry) => entry.data);
  const index = new Map(buildVarietyIndex(varieties, crops).map((entry) => [entry.id, entry]));

  return varieties.map((variety) => {
    const hero = variety.images?.hero ? images.find((image) => image.path === variety.images?.hero) : undefined;
    const data: CompareData = {
      ...index.get(variety.id)!,
      ...(hero ? { image: { src: `/images/varieties/${hero.path}`, alt: hero.alt, width: hero.width, height: hero.height,
        credit: creditIn(hero) } } : {}),
      ...(variety.chili?.scovilleShu
        ? { scovilleShu: { range: [...variety.chili.scovilleShu.range] as [number, number], basis: variety.chili.scovilleShu.basis } }
        : {}),
      sources: variety.sources.map(({ title, url }) => ({ title, url })),
    };
    return { params: { id: variety.id }, props: { data } };
  });
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => new Response(JSON.stringify(props.data), {
  headers: { 'content-type': 'application/json' },
});
