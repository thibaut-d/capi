import { useId, useRef, useState, type ComponentProps } from 'react';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { isLamp, usesWindow, UNBOUNDED_ENVIRONMENTS, setupRecordSchema, usablePlantHeightCm, type SetupRecord, type SetupRepo } from '@capi/domain';
import { Button, Select, TextField } from '../../ui/react';

export const orientations = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] as const;

export const canMeasureHeight = (kind: string) => !(UNBOUNDED_ENVIRONMENTS as readonly string[]).includes(kind);
export const measurementInput = z.string().trim().transform((value) => value.replace(',', '.'))
  .pipe(z.union([z.literal(''), z.string().regex(/^\d+(?:\.\d+)?$/).pipe(z.coerce.number<string>().positive())]));

export { isLamp };

export function MeasurementField({ field, ...props }: { field: 'height' | 'ppfd' } & Omit<ComponentProps<typeof TextField>, 'label'>) {
  const { t } = useTranslation();
  const hint = useId();
  return <div>
    <TextField label={t('setupForm.' + field)} inputMode="decimal" {...props} {...(!props.error && { 'aria-describedby': hint })} />
    <p id={hint} className="text-muted">{t('setupForm.' + field + 'Hint')}</p>
  </div>;
}

type MeasurementProps = {
  field: 'height' | 'ppfd';
  setup: SetupRecord; setups: SetupRepo; onSaved: (record: SetupRecord) => void;
};

export function SetupMeasurement(props: MeasurementProps) {
  if (props.field === 'height') return <MeasurementEditor {...props} />;
  const lamps = props.setup.blocks.light?.sources.filter(source => isLamp(source.kind)) ?? [];
  return lamps.map((_, index) => <MeasurementEditor key={index} {...props} lampIndex={index} />);
}

function MeasurementEditor({ setup, setups, onSaved, field, lampIndex = 0 }: MeasurementProps & { lampIndex?: number }) {
  const { t, i18n } = useTranslation();
  const details = useRef<HTMLDetailsElement>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();
  const env = setup.blocks.environment;
  const light = setup.blocks.light;
  const lamps = light?.sources.filter(source => isLamp(source.kind));
  const lamp = lamps?.[lampIndex];
  const measuringLight = field === 'ppfd';
  if (measuringLight ? !lamp : !env || !canMeasureHeight(env.kind)) return null;
  const height = usablePlantHeightCm(setup.blocks);
  const format = new Intl.NumberFormat(i18n.language);
  const label = measuringLight
    ? lamp?.ppfd ? t('setupForm.lightMeasured', { ppfd: format.format(lamp.ppfd) }) : t('setupForm.addLight')
    : height.confidence === 'unknown' ? t('setupForm.addHeight')
    : t(height.confidence === 'measured' ? 'setupForm.measured' : 'setupForm.calculated',
      { cm: new Intl.NumberFormat(i18n.language).format(height.valueCm) });

  const title = measuringLight && lamp && lamps && lamps.length > 1
    ? [t('setupForm.lampNumber', { number: format.format(lampIndex + 1) }), t('kinds.light.' + lamp.kind), lamp.label, label].filter(Boolean).join(' · ')
    : label;
  return <details className="setup-height" ref={details}>
    <summary>{title}</summary>
    <form className="stack" onSubmit={async (event) => {
      event.preventDefault();
      const parsed = measurementInput.safeParse(new FormData(event.currentTarget).get(field));
      if (!parsed.success) { setError(t(measuringLight ? 'setupForm.badPpfd' : 'setupForm.badHeight')); return; }
      const blocks = { ...setup.blocks };
      if (measuringLight && light && lamp) {
        const source = { ...lamp };
        if (parsed.data === '') delete source.ppfd;
        else source.ppfd = parsed.data;
        blocks.light = { ...light, sources: light.sources.map(item => item === lamp ? source : item) };
      } else if (env && !measuringLight) {
        const environment = { ...env };
        if (parsed.data === '') delete environment.usableHeightCm;
        else environment.usableHeightCm = parsed.data;
        blocks.environment = environment;
      } else return;
      const record = { ...setup, blocks, updatedAt: new Date().toISOString() };
      if (!setupRecordSchema.safeParse(record).success) { setError(t('setupForm.errors.invalid')); return; }
      setSaving(true);
      try {
        await setups.put(record);
        onSaved(record);
        if (details.current) details.current.open = false;
      } catch { setError(t('setupForm.errors.save')); }
      finally { setSaving(false); }
    }}>
      <MeasurementField field={field} name={field} defaultValue={(measuringLight ? lamp?.ppfd : env?.usableHeightCm) ?? ''} error={error} onChange={() => setError(undefined)} />
      <Button type="submit" disabled={saving}>{t(measuringLight ? 'setupForm.saveLight' : 'setupForm.submit')}</Button>
    </form>
  </details>;
}

export function WindowOrientation({ setup, setups, onSaved }: {
  setup: SetupRecord; setups: SetupRepo; onSaved: (record: SetupRecord) => void;
}) {
  const { t } = useTranslation();
  const details = useRef<HTMLDetailsElement>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();
  if (!usesWindow(setup.blocks)) return null;
  const current = setup.blocks.location?.orientation;
  return <details className="setup-height" ref={details}>
    <summary>{current ? t('setupForm.windowFacing', { direction: t('kinds.orientation.' + current) }) : t('setupForm.addOrientation')}</summary>
    <form className="stack" onSubmit={async event => {
      event.preventDefault();
      const direction = new FormData(event.currentTarget).get('orientation');
      const location = { ...setup.blocks.location, kind: setup.blocks.location?.kind ?? 'window' };
      if (direction === '' && !current) {
        if (details.current) details.current.open = false;
        return;
      }
      const orientation = orientations.find(value => value === direction);
      if (orientation) location.orientation = orientation;
      else if (direction === '') delete location.orientation;
      else { setError(t('setupForm.errors.invalid')); return; }
      const record = { ...setup, blocks: { ...setup.blocks, location }, updatedAt: new Date().toISOString() };
      if (!setupRecordSchema.safeParse(record).success) { setError(t('setupForm.errors.invalid')); return; }
      setSaving(true);
      try {
        await setups.put(record);
        onSaved(record);
        if (details.current) details.current.open = false;
      } catch { setError(t('setupForm.errors.save')); }
      finally { setSaving(false); }
    }}>
      <Select name="orientation" label={t('setupForm.orientation')} defaultValue={current ?? ''}
        options={[{ value: '', label: t('setupForm.unknownOrientation') },
          ...orientations.map(value => ({ value, label: t('kinds.orientation.' + value) }))]}
        error={error} onChange={() => setError(undefined)} />
      <Button type="submit" disabled={saving}>{t('setupForm.saveOrientation')}</Button>
    </form>
  </details>;
}
