import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import type { SetupModel } from '@capi/content';
import { Select } from '../../ui/react';
import { repo } from '../repos';
import { SetupForm } from './SetupForm';

// Les modèles viennent d'un JSON généré à la construction (pages/app/models.json.ts) : le contenu
// se lit par le système de fichiers, hors de portée du navigateur.
const MODELS_URL = '/app/models.json';

export function NewSetupScreen() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [models, setModels] = useState<SetupModel[]>([]);
  const [modelId, setModelId] = useState('');

  useEffect(() => {
    let alive = true;
    fetch(MODELS_URL)
      .then((r) => (r.ok ? (r.json() as Promise<SetupModel[]>) : []))
      .then((list) => { if (alive) setModels(list); })
      .catch(() => { if (alive) setModels([]); });
    return () => { alive = false; };
  }, []);

  const label = (text: SetupModel['name']) => (text as Record<string, string | undefined>)[i18n.language] ?? text.fr;
  const model = models.find((m) => m.id === modelId);
  const options = [{ value: '', label: t('setupForm.noModel') }, ...models.map((m) => ({ value: m.id, label: label(m.name) }))];

  return (
    <section className="stack" aria-labelledby="new-setup-title">
      <h1 id="new-setup-title" className="text-display">{t('app.newSetup')}</h1>
      {models.length > 0 ? <Select label={t('setupForm.fromModel')} options={options} value={modelId} onChange={(e) => setModelId(e.target.value)} /> : null}
      {model ? <p className="text-muted">{label(model.description)}</p> : null}
      <SetupForm initial={model?.blocks} onSubmit={async (r) => { await repo.put(r); await navigate({ to: '/app' }); }} />
    </section>
  );
}
