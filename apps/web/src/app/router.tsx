import { createRootRoute, createRoute, createRouter, Link, Outlet, useNavigate, useParams } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { SetupsScreen } from './screens/SetupsScreen';
import { NewSetupScreen } from './screens/NewSetupScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { ChezMoiScreen } from './screens/ChezMoiScreen';
import { SeedsScreen } from './screens/SeedsScreen';
import { SowScreen } from './screens/SowScreen';
import { SplitSheet } from './screens/SplitSheet';
import { HomeScreen } from './screens/HomeScreen';

function SowRoute() {
  const navigate = useNavigate();
  return <SowScreen onSaved={(plant) => void navigate({ to: '/app/plantes/$plantId', params: { plantId: plant.id } })} />;
}

function SowingRoute() {
  const { plantId } = useParams({ from: '/app/plantes/$plantId' });
  const navigate = useNavigate();
  return <SplitSheet sowingId={plantId} onSaved={() => void navigate({ to: '/app' })} />;
}

function Shell() {
  const { t } = useTranslation();
  return (
    <div className="app stack">
      <nav className="app-nav" aria-label={t('app.title')}>
        <Link to="/app" activeOptions={{ exact: true }}>{t('wall.title')}</Link>
        <Link to="/app/chez-moi">{t('chezMoi.title')}</Link>
        <a href="/fr/varietes/">{t('wall.catalogue')}</a>
        <Link to="/app/graines">{t('seeds.title')}</Link>
        <Link to="/app/lieux">{t('app.setups')}</Link>
        <Link to="/app/reglages">{t('app.settings')}</Link>
      </nav>
      <Outlet />
    </div>
  );
}

const root = createRootRoute({ component: Shell });
const home = createRoute({ getParentRoute: () => root, path: '/app', component: HomeScreen });
const setups = createRoute({ getParentRoute: () => root, path: '/app/lieux', component: SetupsScreen });
const newSetup = createRoute({ getParentRoute: () => root, path: '/app/setups/nouveau', component: NewSetupScreen });
const chezMoi = createRoute({ getParentRoute: () => root, path: '/app/chez-moi', component: ChezMoiScreen });
const settings = createRoute({ getParentRoute: () => root, path: '/app/reglages', component: SettingsScreen });
const seeds = createRoute({ getParentRoute: () => root, path: '/app/graines', component: SeedsScreen });
const sow = createRoute({ getParentRoute: () => root, path: '/app/semer', component: SowRoute });
const sowing = createRoute({ getParentRoute: () => root, path: '/app/plantes/$plantId', component: SowingRoute });

// Astro sert `/app/` (app/index.html) : sans barre finale côté routeur, `/app` et `/app/` mènent au même écran.
export const router = createRouter({ routeTree: root.addChildren([home, setups, newSetup, chezMoi, settings, seeds, sow, sowing]), trailingSlash: 'never' });
declare module '@tanstack/react-router' { interface Register { router: typeof router } }
