import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { setupSchema } from '@capi/domain';
import { localizedText, pick, type SetupModel } from '@capi/content';
import { Select } from '../../ui/react';
import { repo } from '../repos';
import { useLangStore } from '../store/lang';
import { SetupForm } from './SetupForm';

// Les modèles viennent d'un JSON généré à la construction (pages/app/models.json.ts) : le contenu
// se lit par le système de fichiers, hors de portée du navigateur.
const MODELS_URL = '/app/models.json';
// Le JSON servi est pré-caché par le service worker mais reste une entrée externe : on le valide avec
// la forme du domaine (blocs = setupSchema) ; un fichier invalide vaut un fetch raté (aucun modèle).
const modelsSchema = z.array(z.object({ id: z.string(), name: localizedText, description: localizedText, blocks: setupSchema }));

export function NewSetupScreen() {
  const { t } = useTranslation();
  const lang = useLangStore((s) => s.lang);
  const navigate = useNavigate();
  const [models, setModels] = useState<SetupModel[]>([]);
  const [modelId, setModelId] = useState('');

  useEffect(() => {
    let alive = true;
    fetch(MODELS_URL)
      .then((r) => (r.ok ? r.json() : []))
      .then((raw: unknown) => {
        const parsed = modelsSchema.safeParse(raw);
        if (alive) setModels(parsed.success ? parsed.data : []);
      })
      .catch(() => { if (alive) setModels([]); });
    return () => { alive = false; };
  }, []);

  const model = models.find((m) => m.id === modelId);
  const options = [{ value: '', label: t('setupForm.noModel') }, ...models.map((m) => ({ value: m.id, label: pick(m.name, lang) }))];

  return (
    <section className="stack" aria-labelledby="new-setup-title">
      <h1 id="new-setup-title" className="text-display">{t('app.newSetup')}</h1>
      {models.length > 1 && <details className="setup-height">
        <summary>{t('setupForm.compare')}</summary>
        <div className="stack">
          <p className="text-muted">{t('setupForm.comparisonLimits')}</p>
          {models.map(m => <div key={m.id} className="card">
            <h2 className="text-title">{pick(m.name, lang)}</h2>
            <p>{pick(m.description, lang)}</p>
            <button type="button" className="link-button" aria-pressed={modelId === m.id} onClick={(event) => {
              setModelId(m.id);
              const panel = event.currentTarget.closest('details');
              if (panel) {
                panel.open = false;
                panel.querySelector('summary')?.focus();
              }
            }}>{t('setupForm.chooseModel', { name: pick(m.name, lang) })}</button>
          </div>)}
        </div>
      </details>}
      {models.length > 0 ? <Select label={t('setupForm.fromModel')} options={options} value={modelId} onChange={(e) => setModelId(e.target.value)} /> : null}
      {model ? <p className="text-muted">{pick(model.description, lang)}</p> : null}
      <SetupForm initial={model?.blocks} onSubmit={async (r) => { await repo.put(r); await navigate({ to: '/app/lieux' }); }} />
    </section>
  );
}
