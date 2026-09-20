import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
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
  });
});
