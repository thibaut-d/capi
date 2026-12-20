import { useEffect, useRef, useState } from 'react';
import { canMeasureHeight, measurementInput, MeasurementField, isLamp } from './SetupMeasurement';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { pick, type SetupModel } from '@capi/content';
import { useLangStore } from '../store/lang';
import { setupDifferences, CONTAINER_KINDS, ENVIRONMENT_KINDS, GROWING_MEDIA, LIGHT_KINDS, LOCATION_KINDS, setupRecordSchema, type Setup, type SetupRecord } from '@capi/domain';
import { Button, CheckCardGroup, Select, TextField } from '../../ui/react';
import { licenseLabel, MEDIUM_PHOTOS, mediumPhotoSrc } from './medium-photos';

const UNKNOWN_MEDIUM = 'unknown';
const knownMedia = (initial: Setup | undefined): string[] => (initial?.growingMedia ?? []).filter((m) => (GROWING_MEDIA as readonly string[]).includes(m));

// Mise en forme des saisies seulement (chaînes, volume vide ou nombre) ; la validation du document
// est celle du domaine, setupRecordSchema, appliquée à la soumission et rapportée champ par champ.
const orientations = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] as const;
const formSchema = z.object({
  name: z.string(),
  location: z.string(),
  environment: z.string(),
  light: z.string(),
  orientation: z.union([z.literal(''), z.enum(orientations)]),
  container: z.string(),
  height: measurementInput,
  ppfd: measurementInput,
  volumeL: z.union([z.literal(''), z.coerce.number().positive('invalid')], { error: 'invalid' }),
});
type FormInput = z.input<typeof formSchema>;
type FormValues = z.output<typeof formSchema>;

const DEFAULTS: FormInput = { name: '', location: 'livingRoom', environment: 'shelf', light: 'led', orientation: '', container: 'pot', height: '', ppfd: '', volumeL: '' };

/** Valeurs de formulaire dérivées des blocs d'un modèle ; les champs absents gardent la valeur par défaut. */
function valuesFrom(initial: Setup | undefined): FormInput {
  if (!initial) return DEFAULTS;
  return {
    name: DEFAULTS.name,
    location: initial.location?.kind ?? DEFAULTS.location,
    environment: initial.environment?.kind ?? DEFAULTS.environment,
    orientation: initial.location?.orientation ?? '',
    light: initial.light?.sources[0]?.kind ?? DEFAULTS.light,
    container: initial.container?.kind ?? DEFAULTS.container,
    ppfd: initial.light?.sources[0]?.ppfd?.toString() ?? '',
    height: initial.environment?.usableHeightCm?.toString() ?? '',
    volumeL: initial.container?.volumeL ?? DEFAULTS.volumeL,
  };
}

/** Reprend les détails du modèle (hauteur, puissance…) seulement si l'utilisateur a gardé le même genre. */
const keepIfSameKind = <T extends { kind: string }>(fromModel: T | undefined, kind: string): Partial<T> => (fromModel && fromModel.kind === kind ? fromModel : {});

/** Traduit une erreur du domaine en erreur de champ ; `undefined` = erreur générale du formulaire. */
function fieldFor(issue: { path: PropertyKey[]; code: string }): { field: 'name' | 'volumeL'; message: string } | undefined {
  const path = issue.path.join('.');
  if (path === 'name' && issue.code === 'too_small') return { field: 'name', message: 'name' };
  if (path === 'name' && issue.code === 'too_big') return { field: 'name', message: 'nameLong' };
  if (path === 'blocks.container.volumeL') return { field: 'volumeL', message: 'volumeGround' };
  return undefined;
}

export type SetupFormProps = { models?: SetupModel[]; onSubmit: (record: SetupRecord) => void | Promise<void>; initial?: Setup | undefined };
export function SetupForm({ onSubmit, initial, models = [] }: SetupFormProps) {
  const lang = useLangStore(s => s.lang);
  const { t } = useTranslation();
  // Plusieurs milieux possibles ; « Je ne sais pas » les vide et reste coché tant qu'on n'en choisit pas un autre.
  const [media, setMedia] = useState<string[]>(() => knownMedia(initial));
  const [unsure, setUnsure] = useState(() => initial?.growingMediaUnknown === true);
  const toggleMedium = (value: string, checked: boolean) => {
    if (value === UNKNOWN_MEDIUM) { setUnsure(checked); if (checked) setMedia([]); return; }
    setUnsure(false);
    setMedia((current) => (checked ? GROWING_MEDIA.filter((m) => m === value || current.includes(m)) : current.filter((m) => m !== value)));
  };
  const { register, handleSubmit, reset, watch, setValue, getValues, setError, trigger, formState: { errors, isSubmitting } } = useForm<FormInput, unknown, FormValues>({ resolver: zodResolver(formSchema), defaultValues: valuesFrom(initial) });
  // Changer de modèle re-remplit les champs dérivés des blocs, sans effacer le nom déjà tapé.
  useEffect(() => { reset({ ...valuesFrom(initial), name: getValues('name') }); setMedia(knownMedia(initial)); setUnsure(initial?.growingMediaUnknown === true); }, [initial, reset, getValues]);

  const [step, setStep] = useState(0);
  const form = useRef<HTMLFormElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const returningToForm = useRef(false);
  useEffect(() => {
    if (step) {
      title.current?.focus({ preventScroll: true });
      title.current?.parentElement?.scrollIntoView?.({ block: 'start' });
    }
    else if (returningToForm.current) form.current?.querySelector<HTMLInputElement>('input[name=name]')?.focus();
  }, [step]);
  const review = () => { returningToForm.current = true; setStep(0); };
  const advance = async () => {
    if (step === 2) {
      if (!(await trigger(['height', 'volumeL'], { shouldFocus: true }))) return;
      if (getValues('container') === 'ground' && getValues('volumeL') !== '') {
        setError('volumeL', { message: 'volumeGround' }, { shouldFocus: true });
        return;
      }
    }
    if (step === 3) {
      if (await trigger('ppfd', { shouldFocus: true })) review();
    } else setStep(step + 1);
  };
  const bounded = canMeasureHeight(watch('environment'));
  const submit = async (f: FormValues) => {
    const environment = { ...keepIfSameKind(initial?.environment, f.environment), kind: f.environment };
    if (canMeasureHeight(f.environment) && f.height !== '') environment.usableHeightCm = f.height;
    else delete environment.usableHeightCm;
    const location = { ...keepIfSameKind(initial?.location, f.location), kind: f.location };
    if (f.light === 'window') {
      if (f.orientation) location.orientation = f.orientation;
      else delete location.orientation;
    }
    const firstLight = initial?.light?.sources[0];
    const source = { ...keepIfSameKind(firstLight, f.light), kind: f.light };
    if (isLamp(f.light) && f.ppfd !== '') source.ppfd = f.ppfd;
    else delete source.ppfd;
    const container: Record<string, unknown> = { ...keepIfSameKind(initial?.container, f.container), kind: f.container };
    if (typeof f.volumeL === 'number') container['volumeL'] = f.volumeL; else delete container['volumeL'];
    const now = new Date().toISOString();
    const r = setupRecordSchema.safeParse({
      id: crypto.randomUUID(),
      name: f.name,
      blocks: {
        schemaVersion: 1,
        location,
        environment,
        light: { sources: [source] },
        container,
        ...(media.length > 0 ? { growingMedia: media } : unsure ? { growingMediaUnknown: true } : {}),
      },
      archived: false,
      createdAt: now,
      updatedAt: now,
    });
    if (!r.success) {
      for (const issue of r.error.issues) {
        const target = fieldFor(issue);
        if (target) setError(target.field, { message: target.message }); else setError('root', { message: 'invalid' });
      }
      return;
    }
    try { await onSubmit(r.data); } catch { setError('root', { message: 'save' }); }
  };

  const options = (group: string, kinds: readonly string[]) => kinds.map((k) => ({ value: k, label: t(`kinds.${group}.${k}`, { defaultValue: k }) }));
  const errorText = (message: string | undefined) => (message ? t(`setupForm.errors.${message}`, { defaultValue: t('setupForm.errors.invalid') }) : undefined);

  return (
    <form ref={form} className="stack" onSubmit={step ? (event) => { event.preventDefault(); void advance(); } : handleSubmit(submit)} noValidate>
      {step === 0 ? <button type="button" className="link-button" onClick={() => setStep(1)}>{t('setupForm.guide')}</button> :
        <header className="stack">
          <p className="text-muted">{t('setupForm.progress', { step })}</p>
          <h2 className="text-title" tabIndex={-1} ref={title}>{t('setupForm.question' + step)}</h2>
          <button type="button" className="link-button" onClick={review}>{t('setupForm.wholeForm')}</button>
        </header>}
      {step === 0 && <TextField label={t('setupForm.name')} autoComplete="off" error={errorText(errors.name?.message)} {...register('name')} />}
      {step === 1 && <div className="setup-shortcuts">
        {([['balcony', 'openAir'], ['garden', 'openAir'], ['window', 'openRoom'], ['indoor', 'shelf'], ['indoor', 'tent']] as const).map(([location, environment]) =>
          <button key={location + environment} type="button" onClick={() => {
            if (getValues('environment') !== environment) setValue('height', '', { shouldValidate: true });
            setValue('location', location);
            setValue('environment', environment);
          }}>{t('setupForm.place.' + (location === 'indoor' ? environment : location))}</button>)}
      </div>}
      {(step === 0 || step === 1) && <>
        <Select label={t('setupForm.location')} options={options('location', LOCATION_KINDS)} {...register('location')} />
        <Select label={t('setupForm.environment')} options={options('environment', ENVIRONMENT_KINDS)} {...register('environment', { onChange: () => setValue('height', '', { shouldValidate: true }) })} />
      </>}
      {(step === 0 || step === 2) && <>
        <Select label={t('setupForm.container')} options={options('container', CONTAINER_KINDS)} {...register('container')} />
        <TextField label={t('setupForm.volumeL')} type="number" inputMode="decimal" min={0} step="any" error={errorText(errors.volumeL?.message)} {...register('volumeL')} />
        {bounded && <MeasurementField field="height" {...register('height')} error={errors.height ? t('setupForm.badHeight') : undefined} />}
      </>}
      {step === 3 && <div className="setup-shortcuts">
        {(['sun', 'window'] as const).map((kind) =>
          <button key={kind} type="button" onClick={() => {
            setValue('light', kind);
            setValue('ppfd', '', { shouldValidate: true });
          }}>{t('setupForm.withoutLamp.' + kind)}</button>)}
      </div>}
      {(step === 0 || step === 3) && <>
        <Select label={t('setupForm.light')} options={options('light', LIGHT_KINDS)} {...register('light', { onChange: () => setValue('ppfd', '', { shouldValidate: true }) })} />
        {watch('light') === 'window' && <Select label={t('setupForm.orientation')}
          options={[{ value: '', label: t('setupForm.unknownOrientation') }, ...options('orientation', orientations)]}
          {...register('orientation')} />}
        {isLamp(watch('light')) && <MeasurementField field="ppfd" {...register('ppfd')} error={errors.ppfd ? t('setupForm.badPpfd') : undefined} />}
      </>}
      {step === 3 && models.length > 0 && <details className="setup-height">
        <summary>{t('setupForm.personalCompare')}</summary>
        <p className="text-muted">{t('setupForm.exampleNote')}</p>
        {models.map(model => {
          const issues = setupDifferences({
            location: watch('location'), environment: watch('environment'), container: watch('container'),
            ppfd: isLamp(watch('light')) && !errors.ppfd ? Number(String(watch('ppfd')).replace(',', '.')) || null : null,
            light: watch('light'), volumeL: Number(watch('volumeL')) || null,
            heightCm: bounded ? Number(String(watch('height')).replace(',', '.')) || null : null,
          }, model.blocks);
          const volume = model.blocks.container?.volumeL;
          return <div key={model.id} className="card">
            <h3 className="text-title">{pick(model.name, lang)}</h3>
            {issues.length ? <ul>{issues.map(issue => <li key={issue}>{t('setupForm.diff.' + issue, {
              ppfd: new Intl.NumberFormat(lang).format(model.blocks.light?.sources[0]?.ppfd ?? 0),
              litres: volume === undefined ? '' : new Intl.NumberFormat(lang).format(volume),
              source: model.blocks.light?.sources.map(s => t('kinds.light.' + s.kind, { defaultValue: s.kind })).join(' + '),
            })}</li>)}</ul> : <p>{t('setupForm.diff.none')}</p>}
          </div>;
        })}
      </details>}
      {step > 0 ? <>
        {step > 1 && <button className="link-button" type="button" onClick={() => setStep(step - 1)}>{t('setupForm.previous')}</button>}
        <Button type="submit">{t(step === 3 ? 'setupForm.review' : 'setupForm.next')}</Button>
      </> : <>
      <CheckCardGroup
        legend={t('setupForm.growingMedia')}
        hint={t('setupForm.growingMediaHint')}
        options={[
          ...GROWING_MEDIA.map((m) => ({ value: m, label: t(`media.${m}`), checked: media.includes(m), imageSrc: mediumPhotoSrc(MEDIUM_PHOTOS[m]) })),
          { value: UNKNOWN_MEDIUM, label: t('setupForm.growingMediaUnknown'), checked: unsure, iconName: 'question' },
        ]}
        onChange={toggleMedium}
      />
      <details className="photo-credits">
        <summary>{t('setupForm.photoCredits')}</summary>
        <ul>
          {GROWING_MEDIA.map((m) => (
            <li key={m}>{t('setupForm.photoCreditLine', { medium: t(`media.${m}`), author: MEDIUM_PHOTOS[m].author, license: licenseLabel(MEDIUM_PHOTOS[m].license) })} <a href={MEDIUM_PHOTOS[m].sourceUrl} target="_blank" rel="noopener noreferrer">{t('setupForm.photoCreditSource')}</a></li>
          ))}
        </ul>
      </details>
      {errors.root?.message ? <p className="field__error" role="alert">{errorText(errors.root.message)}</p> : null}
      <Button type="submit" disabled={isSubmitting}>{t('setupForm.submit')}</Button>
      {initial && (initial.environment?.heightCm || initial.light?.sources[0]?.powerW || initial.container?.heightCm) ? <p className="text-muted">{t('setupForm.fromModelKept')}</p> : null}
      </>}
    </form>
  );
}
