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
});
