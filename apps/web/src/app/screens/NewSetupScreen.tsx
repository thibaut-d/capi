import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { compareLimit, excessOverLimit, setupSchema } from '@capi/domain';
import { localizedText, pick, type SetupModel } from '@capi/content';
import { Select, TextField } from '../../ui/react';
import { repo } from '../repos';
import { useLangStore } from '../store/lang';
import { SetupForm } from './SetupForm';

// Les modèles viennent d'un JSON généré à la construction (pages/app/models.json.ts) : le contenu
// se lit par le système de fichiers, hors de portée du navigateur.
const MODELS_URL = '/app/models.json';
// Le JSON servi est pré-caché par le service worker mais reste une entrée externe : on le valide avec
// la forme du domaine (blocs = setupSchema) ; un fichier invalide vaut un fetch raté (aucun modèle).
const modelsSchema = z.array(z.object({ id: z.string(), name: localizedText, description: localizedText, blocks: setupSchema }));

const axes = ['budget', 'time'] as const;
type Values = Record<typeof axes[number], string>;
type Locks = Record<typeof axes[number], boolean>;
const empty: Values = { budget: '', time: '' };

function Estimates({ limits, name, locks }: { limits: Values; name: string; locks: Locks }) {
  const { t, i18n } = useTranslation();
  const [values, setValues] = useState(empty);
  return <details className="setup-height">
    <summary>{t('setupForm.estimates')}</summary>
    <div className="stack">
      {axes.map(axis => {
        const result = compareLimit(limits[axis], values[axis]);
        const excess = excessOverLimit(limits[axis], values[axis]);
        return <div key={axis}>
          <TextField label={t('setupForm.' + axis + 'Estimate', { name })} inputMode="decimal"
            value={values[axis]} onChange={e => setValues({ ...values, [axis]: e.target.value })} />
          <div role="status">
            <p>{t('setupForm.limitResult.' + result)}</p>
            {excess !== null && <p>{t('setupForm.' + axis + (locks[axis] ? 'Fixed' : 'Flexible'), {
              amount: new Intl.NumberFormat(i18n.language, { maximumSignificantDigits: 12 }).format(excess),
            })}</p>}
          </div>
        </div>;
      })}
    </div>
  </details>;
}

function ModelComparison({ reference, candidate }: { reference: SetupModel; candidate: SetupModel }) {
  const { t, i18n } = useTranslation();
  const describe = ({ blocks }: SetupModel) => {
    const label = (group: string, kind?: string) => kind
      ? t('kinds.' + group + '.' + kind, { defaultValue: kind }) : t('setupForm.unspecified');
    const litres = blocks.container?.volumeL;
    return {
      location: label('location', blocks.location?.kind),
      environment: label('environment', blocks.environment?.kind),
      container: label('container', blocks.container?.kind) + (litres === undefined ? '' :
        ' · ' + new Intl.NumberFormat(i18n.language, { style: 'unit', unit: 'liter' }).format(litres)),
      light: blocks.light?.sources.map(s => label('light', s.kind)).join(' + ') || t('setupForm.unspecified'),
    };
  };
  const before = describe(reference);
  const after = describe(candidate);
  return <dl className="model-comparison">
    {(['location', 'environment', 'container', 'light'] as const).map(key => (
      <div key={key}>
        <dt>{t('setupForm.' + key)}</dt>
        <dd>{before[key] === after[key] ? after[key] :
          t('setupForm.modelChange', { before: before[key], after: after[key] })}</dd>
      </div>
    ))}
  </dl>;
}

export function NewSetupScreen() {
  const { t } = useTranslation();
  const lang = useLangStore((s) => s.lang);
  const navigate = useNavigate();
  const [locks, setLocks] = useState<Locks>({ budget: false, time: false });
  const [limits, setLimits] = useState(empty);
  const [models, setModels] = useState<SetupModel[]>([]);
  const [referenceId, setReferenceId] = useState('');
  const reference = models.find(m => m.id === referenceId);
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
          <details className="setup-height">
            <summary>{t('setupForm.myLimits')}</summary>
            <div className="stack">
              {axes.map(axis => <div key={axis}>
                <TextField readOnly={locks[axis]} label={t('setupForm.' + axis + 'Limit')} inputMode="decimal"
                error={compareLimit(limits[axis], '') === 'invalid' ? t('setupForm.limitResult.invalid') : undefined}
                value={limits[axis]} onChange={e => setLimits({ ...limits, [axis]: e.target.value })} />
                {compareLimit(limits[axis], '') === 'unknown' && <label className="choice">
                  <input type="checkbox" checked={locks[axis]}
                    onChange={e => setLocks({ ...locks, [axis]: e.target.checked })} />
                  {t('setupForm.' + axis + 'Lock')}
                </label>}
              </div>)}
            </div>
          </details>
          <Select label={t('setupForm.compareWith')} options={options} value={referenceId}
            onChange={event => setReferenceId(event.target.value)} />
          {models.map(m => <div key={m.id} className="card">
            <h2 className="text-title">{pick(m.name, lang)}</h2>
            <p>{pick(m.description, lang)}</p>
            {reference && (reference.id === m.id
              ? <p className="text-muted">{t('setupForm.reference')}</p>
              : <ModelComparison reference={reference} candidate={m} />)}
            <Estimates name={pick(m.name, lang)} limits={limits} locks={locks} />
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
      <SetupForm models={models} initial={model?.blocks} onSubmit={async (r) => { await repo.put(r); await navigate({ to: '/app/lieux' }); }} />
    </section>
  );
}
