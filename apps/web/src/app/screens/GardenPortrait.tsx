import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { pick } from '@capi/content';
import { appLang } from '../engine/format';
import type { Portrait } from '../../lib/variety-card';

export function usePortraits(enabled = true) {
  // L'absence du manifeste ne doit jamais bloquer les verdicts, même hors ligne.
  const [portraits, setPortraits] = useState<Record<string, Portrait>>({});
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    fetch('/app/portraits.json', { signal: controller.signal })
      .then(async (response) => {
        if (response.ok) setPortraits(await response.json() as Record<string, Portrait>);
      })
      .catch(() => { /* Les cartes restent lisibles sans photo. */ });
    return () => controller.abort();
  }, [enabled]);

  return portraits;
}

export function GardenPortrait({ portrait }: { portrait: Portrait }) {
  const { i18n } = useTranslation();
  const lang = appLang(i18n.language);
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <span className="vcard__media garden-portrait">
      <img className="vcard__thumb" src={portrait.src} alt={pick(portrait.alt, lang)}
        width={104} height={104} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      <span className="image-credit">{portrait.credit[lang]}</span>
    </span>
  );
}
