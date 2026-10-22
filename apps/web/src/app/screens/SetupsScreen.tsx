import { Link } from '@tanstack/react-router';
import { useLiveQuery } from 'dexie-react-hooks';
import { useTranslation } from 'react-i18next';
import type { SetupRecord } from '@capi/domain';
import { repo } from '../repos';

/** Liste réactive des lieux : undefined tant que la base répond. */
export function useSetups(): SetupRecord[] | undefined { return useLiveQuery(() => repo.list()); }

export function SetupsScreen() {
  const { t } = useTranslation();
  const setups = useSetups();
  return (
    <section className="stack" aria-labelledby="setups-title">
      <h1 id="setups-title" className="text-display">{t('app.setups')}</h1>
      {setups && setups.length === 0 ? <p className="text-muted">{t('app.empty')}</p> : null}
      {setups && setups.length > 0 ? (
        <ul className="card link-list setups-list">
          {setups.map((s) => (
            <li key={s.id}><Link to="/app/lieux/$setupId" params={{ setupId: s.id }}>{s.name}</Link></li>
          ))}
        </ul>
      ) : null}
      <Link className="button" to="/app/setups/nouveau">{t('app.newSetup')}</Link>
    </section>
  );
}
