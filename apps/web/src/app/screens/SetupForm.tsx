import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { CONTAINER_KINDS, ENVIRONMENT_KINDS, LIGHT_KINDS, LOCATION_KINDS, setupSchema, type Setup, type SetupRecord } from '@capi/domain';
import { Button, Select, TextField } from '../../ui/react';

// Ce schéma ne fait que mettre en forme les champs du formulaire ; la règle métier (pas de volume en
// pleine terre, énumérations ouvertes…) reste dans setupSchema de @capi/domain, appliqué à la soumission.
const formSchema = z
  .object({
    name: z.string().min(1, 'name'),
    location: z.string().min(1),
    environment: z.string().min(1),
    light: z.string().min(1),
    container: z.string().min(1),
    volumeL: z.union([z.literal(''), z.coerce.number().positive()], { error: 'invalid' }),
  })
  .refine((f) => !(f.container === 'ground' && typeof f.volumeL === 'number'), { message: 'volumeGround', path: ['volumeL'] });
type FormInput = z.input<typeof formSchema>;
type FormValues = z.output<typeof formSchema>;

const DEFAULTS: FormInput = { name: '', location: 'livingRoom', environment: 'shelf', light: 'led', container: 'pot', volumeL: '' };

/** Valeurs de formulaire dérivées des blocs d'un modèle ; les champs absents gardent la valeur par défaut. */
function valuesFrom(initial: Setup | undefined): FormInput {
  if (!initial) return DEFAULTS;
  return {
    name: DEFAULTS.name,
    location: initial.location?.kind ?? DEFAULTS.location,
    environment: initial.environment?.kind ?? DEFAULTS.environment,
    light: initial.light?.sources[0]?.kind ?? DEFAULTS.light,
    container: initial.container?.kind ?? DEFAULTS.container,
    volumeL: initial.container?.volumeL ?? DEFAULTS.volumeL,
  };
}

/** Reprend les détails du modèle (hauteur, puissance…) seulement si l'utilisateur a gardé le même genre. */
const keepIfSameKind = <T extends { kind: string }>(fromModel: T | undefined, kind: string): Partial<T> => (fromModel && fromModel.kind === kind ? fromModel : {});

export type SetupFormProps = { onSubmit: (record: SetupRecord) => void; initial?: Setup | undefined };
export function SetupForm({ onSubmit, initial }: SetupFormProps) {
  const { t } = useTranslation();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormInput, unknown, FormValues>({ resolver: zodResolver(formSchema), defaultValues: valuesFrom(initial) });
  useEffect(() => { reset(valuesFrom(initial)); }, [initial, reset]);

  const submit = (f: FormValues) => {
    const firstLight = initial?.light?.sources[0];
    const container: Record<string, unknown> = { ...keepIfSameKind(initial?.container, f.container), kind: f.container };
    if (typeof f.volumeL === 'number') container['volumeL'] = f.volumeL; else delete container['volumeL'];
    const blocks = setupSchema.parse({
      schemaVersion: 1,
      location: { ...keepIfSameKind(initial?.location, f.location), kind: f.location },
      environment: { ...keepIfSameKind(initial?.environment, f.environment), kind: f.environment },
      light: { sources: [{ ...keepIfSameKind(firstLight, f.light), kind: f.light }] },
      container,
    });
    const now = new Date().toISOString();
    onSubmit({ id: crypto.randomUUID(), name: f.name, blocks, archived: false, createdAt: now, updatedAt: now });
  };

  const options = (group: string, kinds: readonly string[]) => kinds.map((k) => ({ value: k, label: t(`kinds.${group}.${k}`, { defaultValue: k }) }));
  const errorText = (message: string | undefined) => (message ? t(`setupForm.errors.${message}`, { defaultValue: t('setupForm.errors.invalid') }) : undefined);

  return (
    <form className="stack" onSubmit={handleSubmit(submit)} noValidate>
      <TextField label={t('setupForm.name')} autoComplete="off" error={errorText(errors.name?.message)} {...register('name')} />
      <Select label={t('setupForm.location')} options={options('location', LOCATION_KINDS)} {...register('location')} />
      <Select label={t('setupForm.environment')} options={options('environment', ENVIRONMENT_KINDS)} {...register('environment')} />
      <Select label={t('setupForm.light')} options={options('light', LIGHT_KINDS)} {...register('light')} />
      <Select label={t('setupForm.container')} options={options('container', CONTAINER_KINDS)} {...register('container')} />
      <TextField label={t('setupForm.volumeL')} type="number" inputMode="decimal" min={0} step="any" error={errorText(errors.volumeL?.message)} {...register('volumeL')} />
      <Button type="submit">{t('setupForm.submit')}</Button>
    </form>
  );
}
