import { Component, type ErrorInfo, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/react';

/** Écran de repli : le titre, une phrase rassurante (les données restent sur l'appareil), un bouton. */
function ErrorScreen({ onReload }: { onReload: () => void }) {
  const { t } = useTranslation();
  return (
    <section className="stack" role="alert" aria-labelledby="error-title">
      <h1 id="error-title" className="text-display">{t('app.errorTitle')}</h1>
      <p>{t('app.errorHint')}</p>
      <Button onClick={onReload}>{t('app.reload')}</Button>
    </section>
  );
}

type Props = { children: ReactNode; onReload?: () => void };
type State = { failed: boolean };

/**
 * Garde-fou de /app (spec socle § 10) : une erreur de rendu non rattrapée n'affiche plus une page
 * blanche mais un écran nommé. Classe obligatoire : React n'expose pas `componentDidCatch` aux hooks.
 */
export class ErrorBoundary extends Component<Props, State> {
  override state: State = { failed: false };
  static getDerivedStateFromError(): State {
    return { failed: true };
  }
  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(error, info.componentStack);
  }
  override render(): ReactNode {
    if (!this.state.failed) return this.props.children;
    return <ErrorScreen onReload={this.props.onReload ?? (() => location.reload())} />;
  }
}
