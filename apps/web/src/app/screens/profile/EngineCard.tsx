import { memo } from 'react';
import { GardenPortrait } from '../GardenPortrait';
import { useTranslation } from 'react-i18next';
import { pick, type VarietyIndexEntry } from '@capi/content';
import { RatingRow } from '../../../ui/react';
import type { Verdict } from '@capi/domain';
import { appLang } from '../../engine/format';
import { VerdictIcon } from '../../components/VerdictIcon';
import type { Portrait } from '../../../lib/variety-card';

/** Même vignette et même provenance que la carte compacte du catalogue. */
export const EngineCard = memo(function EngineCard({ entry, portrait, line, verdict, level = 3 }: { entry: VarietyIndexEntry; portrait?: Portrait | undefined; line: string; verdict?: Verdict; level?: 2 | 3 }) {
  const { t, i18n } = useTranslation();
  const lang = appLang(i18n.language);
  const Title = level === 2 ? 'h2' : 'h3';
  const { taste, heat } = entry.scores;
  return (
    <article className="vcard vcard--compact" data-id={entry.id}>
      <div className="vcard__top">
        {portrait && <GardenPortrait key={portrait.src} portrait={portrait} />}
        <div className="vcard__id">
          <Title className="vcard__name"><a className="vcard__link" href={`/${lang}/varietes/${entry.id}`}>{pick(entry.name, lang)}</a></Title>
          {taste !== undefined || heat !== undefined ? (
            <div className="vcard__scores">
              {taste !== undefined ? <RatingRow label={t('chezMoi.score.taste')} value={taste} icon="taste" outOf={t('chezMoi.score.outOf')} locale={lang} /> : null}
              {heat !== undefined ? <RatingRow label={t('chezMoi.score.heat')} value={heat} icon="flame" outOf={t('chezMoi.score.outOf')} locale={lang} /> : null}
            </div>
          ) : null}
        </div>
      </div>
      <p className="engine-line">{verdict ? <VerdictIcon verdict={verdict} /> : null}{line}</p>
    </article>
  );
});
