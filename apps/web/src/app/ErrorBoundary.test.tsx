import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ErrorBoundary } from './ErrorBoundary';
import { i18n } from './i18n';

function Broken(): never {
  throw new Error('cassé exprès');
}

describe('ErrorBoundary', () => {
  afterEach(() => vi.restoreAllMocks());
  it("affiche l'écran d'erreur quand un enfant jette, et le bouton recharge", async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {}); // React relaie l'erreur en console : attendu ici
    const onReload = vi.fn();
    render(
      <I18nextProvider i18n={i18n}>
        <ErrorBoundary onReload={onReload}>
          <Broken />
        </ErrorBoundary>
      </I18nextProvider>,
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Quelque chose s'est cassé");
    expect(screen.getByRole('alert')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Recharger' }));
    expect(onReload).toHaveBeenCalledTimes(1);
  });
  it('rend ses enfants tant que rien ne casse', () => {
    const text = 'tout va bien';
    render(
      <I18nextProvider i18n={i18n}>
        <ErrorBoundary>
          <p>{text}</p>
        </ErrorBoundary>
      </I18nextProvider>,
    );
    expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
