import { createRootRoute, createRoute, createRouter, Link, Outlet, redirect, useNavigate, useParams, useRouterState } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { SetupsScreen } from './screens/SetupsScreen';
import { NewSetupScreen } from './screens/NewSetupScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { ChezMoiScreen } from './screens/ChezMoiScreen';
import { SeedsScreen } from './screens/SeedsScreen';
import { SowScreen } from './screens/SowScreen';
import { HomeScreen } from './screens/HomeScreen';
import { PlantScreen } from './screens/PlantScreen';
import { PhotoCapture } from './screens/PhotoCapture';
import { SetupScreen } from './screens/SetupScreen';
import { NotFoundScreen } from './screens/NotFoundScreen';

function SowRoute() {
  const navigate = useNavigate();
  return <SowScreen onSaved={(plant) => void navigate({ to: '/app/plantes/$plantId', params: { plantId: plant.id } })} />;
}

function SowingRoute() {
  const { plantId } = useParams({ from: '/app/plantes/$plantId' });
  const navigate = useNavigate();
  return <PlantScreen key={plantId} plantId={plantId} onSplit={(children) => void navigate({ to: '/app/plantes/$plantId', params: { plantId: children[0]?.id ?? plantId } })} onEnded={() => void navigate({ to: '/app' })} />;
}

function PhotoRoute() {
  const navigate = useNavigate();
  const preferredPlantId = typeof window === 'undefined' ? undefined : new URLSearchParams(window.location.search).get('plant') ?? undefined;
  return <PhotoCapture preferredPlantId={preferredPlantId} onSaved={(plantId) => void navigate({ to: '/app/plantes/$plantId', params: { plantId } })} />;
}

function SetupRoute() {
  const { setupId } = useParams({ from: '/app/lieux/$setupId' });
  return <SetupScreen key={setupId} setupId={setupId} />;
}

/** Les écrans sans entrée propre restent rattachés à leur rubrique : on sait toujours où l'on est. */
export function appSection(pathname: string): 'plants' | 'setups' | null {
  if (/^\/app\/(semer|photo|plantes)(\/|$)/.test(pathname)) return 'plants';
  if (/^\/app\/setups(\/|$)/.test(pathname)) return 'setups';
  return null;
}

function Shell() {
  const { t } = useTranslation();
  const section = appSection(useRouterState({ select: (state) => state.location.pathname }));
  return (
    <div className="app stack">
      <nav className="app-nav" aria-label={t('app.title')}>
        <Link to="/app" activeOptions={{ exact: true }} {...(section === 'plants' ? { 'aria-current': 'true' as const } : {})}>{t('wall.title')}</Link>
        <Link to="/app/chez-moi">{t('chezMoi.title')}</Link>
        <Link to="/app/graines">{t('seeds.title')}</Link>
        <Link to="/app/lieux" {...(section === 'setups' ? { 'aria-current': 'true' as const } : {})}>{t('app.setups')}</Link>
      </nav>
      <Outlet />
    </div>
  );
}

const root = createRootRoute({ component: Shell, notFoundComponent: NotFoundScreen });
const home = createRoute({ getParentRoute: () => root, path: '/app', component: HomeScreen });
const setups = createRoute({ getParentRoute: () => root, path: '/app/lieux', component: SetupsScreen });
const setup = createRoute({ getParentRoute: () => root, path: '/app/lieux/$setupId', component: SetupRoute });
// Ancienne adresse de la liste des lieux : renvoyée vers /app/lieux plutôt qu'un écran introuvable.
const oldSetups = createRoute({ getParentRoute: () => root, path: '/app/setups', beforeLoad: () => { throw redirect({ to: '/app/lieux' }); } });
const newSetup = createRoute({ getParentRoute: () => root, path: '/app/setups/nouveau', component: NewSetupScreen });
const chezMoi = createRoute({ getParentRoute: () => root, path: '/app/chez-moi', component: ChezMoiScreen });
const settings = createRoute({ getParentRoute: () => root, path: '/app/reglages', component: SettingsScreen });
const seeds = createRoute({ getParentRoute: () => root, path: '/app/graines', component: SeedsScreen });
const sow = createRoute({ getParentRoute: () => root, path: '/app/semer', component: SowRoute });
const sowing = createRoute({ getParentRoute: () => root, path: '/app/plantes/$plantId', component: SowingRoute });
const photo = createRoute({ getParentRoute: () => root, path: '/app/photo', component: PhotoRoute });

// Astro sert `/app/` (app/index.html) : sans barre finale côté routeur, `/app` et `/app/` mènent au même écran.
// Seul /app/ est servi pour les fiches locales. Le fragment reste sur l’appareil,
// y compris au rechargement sans service worker. Les autres pages gardent leur URL.
const localRecord = /^\/(lieux|plantes)\/[a-zA-Z0-9_-]+$/;
export const router = createRouter({
  rewrite: {
    input: ({ url }) => {
      const path = url.hash.slice(1);
      if ((url.pathname === '/app/' || url.pathname === '/app') && localRecord.test(path)) {
        url.pathname = '/app' + path;
        url.hash = '';
      }
      return url;
    },
    output: ({ url }) => {
      const path = url.pathname.slice('/app'.length);
      if (url.pathname.startsWith('/app/') && localRecord.test(path)) {
        url.pathname = '/app/';
        url.hash = path;
      }
      return url;
    },
  },
  routeTree: root.addChildren([home, setups, setup, oldSetups, newSetup, chezMoi, settings, seeds, sow, sowing, photo]), trailingSlash: 'never',
});
declare module '@tanstack/react-router' { interface Register { router: typeof router } }
