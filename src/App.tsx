import React, { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { WikiRoute } from './data/wikiData';
import { AirRaidPage } from './pages/AirRaidPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { ShipsPage } from './pages/ShipsPage';
import { UniversePage } from './pages/UniversePage';

const HASH_TO_ROUTE: Record<string, WikiRoute> = {
  '': 'home',
  home: 'home',
  universe: 'universe',
  'war-of-nova': 'universe',
  'universe/economy': 'universe-economy',
  'universe/combat': 'universe-combat',
  'air-raid': 'air-raid',
  'getting-started': 'air-raid',
  'air-raid/mechanics': 'air-raid-mechanics',
  mechanics: 'air-raid-mechanics',
  ships: 'ships',
  'ships/strike-craft': 'ships-strikecraft',
  'ships/officers': 'ships-officers',
  faq: 'faq',
};

const ROUTE_TO_HASH: Record<WikiRoute, string> = {
  home: '#home',
  universe: '#universe',
  'universe-economy': '#universe/economy',
  'universe-combat': '#universe/combat',
  'air-raid': '#air-raid',
  'air-raid-mechanics': '#air-raid/mechanics',
  ships: '#ships',
  'ships-strikecraft': '#ships/strike-craft',
  'ships-officers': '#ships/officers',
  faq: '#faq',
};

function readRouteFromHash(): WikiRoute {
  if (typeof window === 'undefined') return 'home';
  const cleaned = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return HASH_TO_ROUTE[cleaned] ?? 'home';
}

export function App() {
  const [activeRoute, setActiveRoute] = useState<WikiRoute>(() => readRouteFromHash());

  useEffect(() => {
    const syncRoute = () => {
      setActiveRoute(readRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigate = useCallback((route: WikiRoute) => {
    setActiveRoute(route);
    const nextHash = ROUTE_TO_HASH[route];
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0C10] text-[#E8ECF2]">
      <Navbar activeRoute={activeRoute} onNavigate={navigate} />

      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {activeRoute === 'home' && <HomePage onNavigate={navigate} />}
          {activeRoute === 'universe' && (
            <UniversePage subView="lore" onNavigate={navigate} />
          )}
          {activeRoute === 'universe-economy' && (
            <UniversePage subView="economy" onNavigate={navigate} />
          )}
          {activeRoute === 'universe-combat' && (
            <UniversePage subView="combat" onNavigate={navigate} />
          )}
          {activeRoute === 'air-raid' && (
            <AirRaidPage subView="getting-started" onNavigate={navigate} />
          )}
          {activeRoute === 'air-raid-mechanics' && (
            <AirRaidPage subView="mechanics" onNavigate={navigate} />
          )}
          {activeRoute === 'ships' && (
            <ShipsPage subView="roster" onNavigate={navigate} />
          )}
          {activeRoute === 'ships-strikecraft' && (
            <ShipsPage subView="strikecraft" onNavigate={navigate} />
          )}
          {activeRoute === 'ships-officers' && (
            <ShipsPage subView="officers" onNavigate={navigate} />
          )}
          {activeRoute === 'faq' && <FaqPage />}
        </div>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
