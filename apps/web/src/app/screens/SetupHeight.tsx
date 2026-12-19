import { useId, useRef, useState, type ComponentProps } from 'react';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { UNBOUNDED_ENVIRONMENTS, setupRecordSchema, usablePlantHeightCm, type SetupRecord, type SetupRepo } from '@capi/domain';
import { Button, TextField } from '../../ui/react';

export const canMeasureHeight = (kind: string) => !(UNBOUNDED_ENVIRONMENTS as readonly string[]).includes(kind);
export const heightInput = z.string().trim().transform((value) => value.replace(',', '.'))
  .pipe(z.union([z.literal(''), z.string().regex(/^\d+(?:\.\d+)?$/).pipe(z.coerce.number<string>().positive())]));

export function HeightField(props: Omit<ComponentProps<typeof TextField>, 'label'>) {
  const { t } = useTranslation();
  const hint = useId();
  return <div>
    <TextField label={t('setupForm.height')} inputMode="decimal" {...props} {...(!props.error && { 'aria-describedby': hint })} />
    <p id={hint} className="text-muted">{t('setupForm.heightHint')}</p>
  </div>;
}

export function SetupHeight({ setup, setups, onSaved }: {
  setup: SetupRecord; setups: SetupRepo; onSaved: (record: SetupRecord) => void;
}) {
  const { t, i18n } = useTranslation();
  const details = useRef<HTMLDetailsElement>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();
  const env = setup.blocks.environment;
  if (!env || !canMeasureHeight(env.kind)) return null;
  const height = usablePlantHeightCm(setup.blocks);
  const label = height.confidence === 'unknown' ? t('setupForm.addHeight')
    : t(height.confidence === 'measured' ? 'setupForm.measured' : 'setupForm.calculated',
      { cm: new Intl.NumberFormat(i18n.language).format(height.valueCm) });

  return <details className="setup-height" ref={details}>
    <summary>{label}</summary>
    <form className="stack" onSubmit={async (event) => {
      event.preventDefault();
      const parsed = heightInput.safeParse(new FormData(event.currentTarget).get('height'));
      if (!parsed.success) { setError(t('setupForm.badHeight')); return; }
      const environment = { ...env };
      if (parsed.data === '') delete environment.usableHeightCm;
      else environment.usableHeightCm = parsed.data;
      const record = { ...setup, blocks: { ...setup.blocks, environment }, updatedAt: new Date().toISOString() };
      if (!setupRecordSchema.safeParse(record).success) { setError(t('setupForm.errors.invalid')); return; }
      setSaving(true);
      try {
        await setups.put(record);
        onSaved(record);
        if (details.current) details.current.open = false;
      } catch { setError(t('setupForm.errors.save')); }
      finally { setSaving(false); }
    }}>
      <HeightField name="height" defaultValue={env.usableHeightCm ?? ''} error={error} onChange={() => setError(undefined)} />
      <Button type="submit" disabled={saving}>{t('setupForm.submit')}</Button>
    </form>
  </details>;
}
