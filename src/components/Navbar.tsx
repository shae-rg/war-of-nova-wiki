import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { getSmartDownloadInfo, WikiRoute } from '../data/wikiData';

interface NavbarProps {
  activeRoute: WikiRoute;
  onNavigate: (route: WikiRoute) => void;
}

interface NavItem {
  label: string;
  route: WikiRoute;
  matches: WikiRoute[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', route: 'home', matches: ['home'] },
  {
    label: 'Universe',
    route: 'universe',
    matches: ['universe', 'universe-economy', 'universe-combat'],
  },
  { label: 'Air Raid', route: 'air-raid', matches: ['air-raid', 'air-raid-mechanics'] },
  {
    label: 'Ships',
    route: 'ships',
    matches: ['ships', 'ships-strikecraft', 'ships-officers'],
  },
  { label: 'FAQ', route: 'faq', matches: ['faq'] },
];

export const Navbar: React.FC<NavbarProps> = ({ activeRoute, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const download = getSmartDownloadInfo();

  const handleSelect = (route: WikiRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0C10]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-base sm:text-lg font-extrabold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF9645]"
        >
          War of Nova
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = item.matches.includes(activeRoute);
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleSelect(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF9645] ${
                  isActive
                    ? 'text-[#FFC47E]'
                    : 'text-[#C4CBD6] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#FF9645]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={download.href}
            target="_blank"
            rel="noopener noreferrer"
            className="won-amber-btn won-chamfer-sm hidden sm:inline-flex min-h-[40px] items-center justify-center px-5 py-2 font-label text-sm font-bold tracking-[0.1em] uppercase transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC47E]"
          >
            {download.shortLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center border border-white/15 bg-[#14161E] text-white transition-colors hover:border-[#FF9645] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#11131A] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.matches.includes(activeRoute);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleSelect(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[48px] w-full items-center justify-between px-3 text-left text-base font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FF9645]/12 text-[#FFC47E]'
                      : 'text-[#D2D8E2] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="font-label text-xs font-bold tracking-widest text-[#FF9645] uppercase">
                      Viewing
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-white/10">
            <a
              href={download.href}
              target="_blank"
              rel="noopener noreferrer"
              className="won-amber-btn won-chamfer-sm flex min-h-[48px] w-full items-center justify-center px-5 py-3 font-label text-base font-bold tracking-[0.12em] uppercase"
            >
              {download.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
