import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Setup } from '@capi/domain';
import { SetupForm } from './SetupForm';
import { I18nextProvider } from 'react-i18next';
import { i18n } from '../i18n';
describe('SetupForm', () => {
  it('soumet un setup minimal validé', async () => {
    const onSubmit = vi.fn();
    render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} /></I18nextProvider>);
    await userEvent.type(screen.getByLabelText('Nom'), 'Étagère du salon');
    await userEvent.selectOptions(screen.getByLabelText('Lieu'), 'livingRoom');
    await userEvent.selectOptions(screen.getByLabelText('Environnement'), 'shelf');
    await userEvent.selectOptions(screen.getByLabelText('Lumière'), 'led');
    await userEvent.selectOptions(screen.getByLabelText('Contenant'), 'pot');
    await userEvent.type(screen.getByLabelText('Volume (L)'), '10');
    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ name: 'Étagère du salon', blocks: expect.objectContaining({ container: { kind: 'pot', volumeL: 10 } }) }));
  });
  it('refuse un nom vide et un volume en pleine terre', async () => {
    const onSubmit = vi.fn();
    render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} /></I18nextProvider>);
    await userEvent.selectOptions(screen.getByLabelText('Contenant'), 'ground');
    await userEvent.type(screen.getByLabelText('Volume (L)'), '10');
    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(await screen.findAllByRole('alert')).not.toHaveLength(0);
    expect(screen.getByText('Pas de volume en pleine terre')).toBeInTheDocument();
    expect(screen.getByText('Donne un nom')).toBeInTheDocument();
  });
  it('refuse un nom de 81 caractères avec le message du domaine', async () => {
    const onSubmit = vi.fn();
    render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} /></I18nextProvider>);
    await userEvent.type(screen.getByLabelText('Nom'), 'a'.repeat(81));
    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('80 caractères maximum');
    expect(onSubmit).not.toHaveBeenCalled();
  });
  it("affiche l'échec d'enregistrement quand onSubmit rejette", async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error('quota'));
    render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} /></I18nextProvider>);
    await userEvent.type(screen.getByLabelText('Nom'), 'Balcon');
    await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
    expect(await screen.findByRole('alert')).toHaveTextContent("Impossible d'enregistrer");
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
  describe('milieu de culture', () => {
    const renderForm = (onSubmit = vi.fn(), initial?: Setup) => render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} initial={initial} /></I18nextProvider>);
    const submitted = async (onSubmit: ReturnType<typeof vi.fn>) => {
      await userEvent.type(screen.getByLabelText('Nom'), 'Tente');
      await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
      return (onSubmit.mock.calls[0]?.[0] as { blocks: Setup }).blocks;
    };
    it('pose la question en groupe de cases, avec son aide et « Je ne sais pas »', () => {
      renderForm();
      const group = screen.getByRole('group', { name: 'Dans quoi poussent tes plants ?' });
      expect(group).toHaveAccessibleDescription('Un mélange coco + perlite compte comme coco.');
      const labels = [...group.querySelectorAll('label')].map((l) => l.textContent);
      expect(labels).toEqual(['Terreau', 'Fibre de coco', 'Sol vivant', "Hydroponie (dans l'eau)", 'Pleine terre', 'Je ne sais pas']);
      for (const box of screen.getAllByRole('checkbox')) expect(box).not.toBeChecked();
    });
    it('n’enregistre aucun champ quand on ne répond pas', async () => {
      const onSubmit = vi.fn();
      renderForm(onSubmit);
      expect((await submitted(onSubmit)).growingMedia).toBeUndefined();
    });
    it('accepte plusieurs réponses, dans l’ordre fixe des milieux', async () => {
      const onSubmit = vi.fn();
      renderForm(onSubmit);
      await userEvent.click(screen.getByRole('checkbox', { name: 'Fibre de coco' }));
      await userEvent.click(screen.getByRole('checkbox', { name: 'Terreau' }));
      expect(screen.getByRole('checkbox', { name: 'Terreau' })).toBeChecked();
      expect((await submitted(onSubmit)).growingMedia).toEqual(['pottingMix', 'coco']);
    });
    it('« Je ne sais pas » vide les autres, et choisir un milieu le décoche', async () => {
      const onSubmit = vi.fn();
      renderForm(onSubmit);
      await userEvent.click(screen.getByRole('checkbox', { name: 'Terreau' }));
      await userEvent.click(screen.getByRole('checkbox', { name: 'Je ne sais pas' }));
      expect(screen.getByRole('checkbox', { name: 'Terreau' })).not.toBeChecked();
      expect(screen.getByRole('checkbox', { name: 'Je ne sais pas' })).toBeChecked();
      await userEvent.click(screen.getByRole('checkbox', { name: 'Sol vivant' }));
      expect(screen.getByRole('checkbox', { name: 'Je ne sais pas' })).not.toBeChecked();
      await userEvent.click(screen.getByRole('checkbox', { name: 'Je ne sais pas' }));
      expect((await submitted(onSubmit)).growingMedia).toBeUndefined();
    });
    it('« Je ne sais pas » est enregistré à part, sans milieu', async () => {
      const onSubmit = vi.fn();
      renderForm(onSubmit);
      await userEvent.click(screen.getByRole('checkbox', { name: 'Terreau' }));
      await userEvent.click(screen.getByRole('checkbox', { name: 'Je ne sais pas' }));
      const blocks = await submitted(onSubmit);
      expect(blocks.growingMediaUnknown).toBe(true);
      expect(blocks.growingMedia).toBeUndefined();
    });
    it('choisir un milieu efface « Je ne sais pas » de l’enregistrement', async () => {
      const onSubmit = vi.fn();
      renderForm(onSubmit);
      await userEvent.click(screen.getByRole('checkbox', { name: 'Je ne sais pas' }));
      await userEvent.click(screen.getByRole('checkbox', { name: 'Fibre de coco' }));
      const blocks = await submitted(onSubmit);
      expect(blocks.growingMediaUnknown).toBeUndefined();
      expect(blocks.growingMedia).toEqual(['coco']);
    });
    it('reprend « Je ne sais pas » d’un setup déjà enregistré', async () => {
      const onSubmit = vi.fn();
      renderForm(onSubmit, { schemaVersion: 1, growingMediaUnknown: true });
      expect(screen.getByRole('checkbox', { name: 'Je ne sais pas' })).toBeChecked();
      expect((await submitted(onSubmit)).growingMediaUnknown).toBe(true);
    });
    it('met une image sur chaque carte, photo ou pictogramme, décorative', () => {
      renderForm();
      const cards = [...screen.getByRole('group', { name: 'Dans quoi poussent tes plants ?' }).querySelectorAll('label.check-card')];
      expect(cards).toHaveLength(6);
      for (const card of cards) expect(card.querySelector('img[alt=""], [aria-hidden="true"].check-card__photo')).not.toBeNull();
      expect(cards.filter((card) => card.querySelector('img')).length).toBe(5);
    });
    it('se coche au clavier (espace)', async () => {
      renderForm();
      screen.getByRole('checkbox', { name: "Hydroponie (dans l'eau)" }).focus();
      await userEvent.keyboard(' ');
      expect(screen.getByRole('checkbox', { name: "Hydroponie (dans l'eau)" })).toBeChecked();
    });
    it('reprend les milieux d’un modèle et les enregistre', async () => {
      const onSubmit = vi.fn();
      renderForm(onSubmit, { schemaVersion: 1, growingMedia: ['coco', 'hydro'] });
      expect(screen.getByRole('checkbox', { name: 'Fibre de coco' })).toBeChecked();
      expect(screen.getByRole('checkbox', { name: "Hydroponie (dans l'eau)" })).toBeChecked();
      expect((await submitted(onSubmit)).growingMedia).toEqual(['coco', 'hydro']);
    });
  });
  describe('avec un modèle', () => {
    const model: Setup = {
      schemaVersion: 1,
      environment: { kind: 'tent', heightCm: 120 },
      light: { sources: [{ kind: 'hps', powerW: 250 }] },
      container: { kind: 'fabricPot', volumeL: 15, heightCm: 25 },
    };
    it('pré-remplit les listes et le volume, garde le nom tapé et conserve les détails du modèle', async () => {
      const onSubmit = vi.fn();
      const { rerender } = render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} initial={model} /></I18nextProvider>);
      expect(screen.getByLabelText('Environnement')).toHaveValue('tent');
      expect(screen.getByLabelText('Lumière')).toHaveValue('hps');
      expect(screen.getByLabelText('Contenant')).toHaveValue('fabricPot');
      expect(screen.getByLabelText('Volume (L)')).toHaveValue(15);
      expect(screen.getByText('Les détails du modèle (hauteurs, lampe) sont conservés')).toBeInTheDocument();
      await userEvent.type(screen.getByLabelText('Nom'), 'Tente du garage');
      const other: Setup = { schemaVersion: 1, environment: { kind: 'shelf', heightCm: 60 } };
      rerender(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} initial={other} /></I18nextProvider>);
      expect(screen.getByLabelText('Nom')).toHaveValue('Tente du garage');
      expect(screen.getByLabelText('Environnement')).toHaveValue('shelf');
      await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
      expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ name: 'Tente du garage', blocks: expect.objectContaining({ environment: { kind: 'shelf', heightCm: 60 } }) }));
    });
    it('abandonne les détails du modèle quand le genre change', async () => {
      const onSubmit = vi.fn();
      render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} initial={model} /></I18nextProvider>);
      await userEvent.type(screen.getByLabelText('Nom'), 'Étagère');
      await userEvent.selectOptions(screen.getByLabelText('Environnement'), 'shelf');
      await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
      expect(onSubmit).toHaveBeenCalledTimes(1);
      const record = onSubmit.mock.calls[0]?.[0] as { blocks: Setup };
      expect(record.blocks.environment).toEqual({ kind: 'shelf' });
      expect(record.blocks.light?.sources[0]).toEqual({ kind: 'hps', powerW: 250 });
      expect(record.blocks.container).toEqual({ kind: 'fabricPot', volumeL: 15, heightCm: 25 });
    });
  });
  it('donne les crédits des cinq photos de la question du milieu', () => {
    render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={vi.fn()} /></I18nextProvider>);
    const credits = screen.getByText('Photos : crédits').closest('details') as HTMLElement;
    expect(credits).not.toBeNull();
    expect(credits.querySelectorAll('li')).toHaveLength(5);
    expect(credits).toHaveTextContent("Banana patrol, CC BY-SA 3.0");
    expect(credits.querySelectorAll('a[href^="https://commons.wikimedia.org/wiki/File:"]')).toHaveLength(5);
  });
});

it('guide du lieu à la lumière en conservant la place et le nom jusqu’à la confirmation', async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} /></I18nextProvider>);
  const click = (name: string) => user.click(screen.getByRole('button', { name }));
  await user.type(screen.getByLabelText('Nom'), 'Balcon');
  await click('Me guider en 3 étapes');
  await click('Balcon en plein air');
  await click('Continuer');
  expect(screen.queryByLabelText(/Hauteur disponible/)).toBeNull();
  await user.type(screen.getByLabelText('Volume (L)'), '12');
  await click('Continuer');
  await click('Sans lampe, au soleil');
  expect(screen.queryByLabelText(/PPFD/)).toBeNull();
  await click('Retour');
  expect(screen.getByLabelText('Volume (L)')).toHaveValue(12);
  await click('Continuer');
  await click('Revoir mes choix');
  expect(onSubmit).not.toHaveBeenCalled();
  expect(screen.getByLabelText('Nom')).toHaveFocus();
  await click('Enregistrer');
  expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ name: 'Balcon', blocks: expect.objectContaining({
    location: { kind: 'balcony' }, environment: { kind: 'openAir' }, container: { kind: 'pot', volumeL: 12 }, light: { sources: [{ kind: 'sun' }] },
  }) }));
});

it('enregistre l’exposition de la fenêtre et ignore la réponse masquée sous lampe', async () => {
  const onSubmit = vi.fn();
  render(<I18nextProvider i18n={i18n}><SetupForm onSubmit={onSubmit} /></I18nextProvider>);
  await userEvent.type(screen.getByLabelText('Nom'), 'Bureau');
  await userEvent.selectOptions(screen.getByLabelText('Lumière'), 'window');
  const direction = screen.getByLabelText('Orientation de la fenêtre');
  expect(direction).toHaveValue('');
  await userEvent.selectOptions(direction, 'SW');
  await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
  expect(onSubmit.mock.calls[0]![0].blocks.location.orientation).toBe('SW');
  await userEvent.selectOptions(screen.getByLabelText('Lumière'), 'led');
  await userEvent.click(screen.getByRole('button', { name: 'Enregistrer' }));
  expect(onSubmit.mock.calls[1]![0].blocks.location.orientation).toBeUndefined();
});
