import { createRootRoute, createRoute, createRouter, Link, Outlet } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { SetupsScreen } from './screens/SetupsScreen';
import { NewSetupScreen } from './screens/NewSetupScreen';
import { SettingsScreen } from './screens/SettingsScreen';

function Shell() {
  const { t } = useTranslation();
  return (
    <div className="app stack">
      <nav className="app-nav" aria-label={t('app.title')}>
        <Link to="/app" activeOptions={{ exact: true }}>{t('app.setups')}</Link>
        <Link to="/app/reglages">{t('app.settings')}</Link>
      </nav>
      <Outlet />
    </div>
  );
}

const root = createRootRoute({ component: Shell });
const setups = createRoute({ getParentRoute: () => root, path: '/app', component: SetupsScreen });
const newSetup = createRoute({ getParentRoute: () => root, path: '/app/setups/nouveau', component: NewSetupScreen });
const settings = createRoute({ getParentRoute: () => root, path: '/app/reglages', component: SettingsScreen });

// Astro sert `/app/` (app/index.html) : sans barre finale côté routeur, `/app` et `/app/` mènent au même écran.
export const router = createRouter({ routeTree: root.addChildren([setups, newSetup, settings]), trailingSlash: 'never' });
declare module '@tanstack/react-router' { interface Register { router: typeof router } }
