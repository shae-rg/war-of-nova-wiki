import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getSmartDownloadInfo, WikiRoute, WON_LINKS } from '../data/wikiData';

interface FooterProps {
  onNavigate: (route: WikiRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const download = getSmartDownloadInfo();

  return (
    <footer className="mt-20 border-t border-white/10 bg-[#0E1016]">
      <div className="h-[2px] w-full won-beam-amber opacity-70" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-base font-extrabold tracking-[0.14em] text-white uppercase">
              War of Nova
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A5A6AC]">
              Your Fleet. Your Strategy. Your Mission. Official Command Wiki and Air Raid Field Manual by Revolving Games.
            </p>
          </div>

          <div>
            <h2 className="font-label text-xs font-bold tracking-[0.16em] text-[#FF9645] uppercase">
              Wiki Sections
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#C4CBD6]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('universe')}
                  className="py-1 hover:text-white transition-colors cursor-pointer"
                >
                  Lore &amp; 8 Factions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('universe-economy')}
                  className="py-1 hover:text-white transition-colors cursor-pointer"
                >
                  Base &amp; Economy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('universe-combat')}
                  className="py-1 hover:text-white transition-colors cursor-pointer"
                >
                  4X Combat &amp; Seasons
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('air-raid')}
                  className="py-1 hover:text-white transition-colors cursor-pointer"
                >
                  Air Raid Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ships')}
                  className="py-1 hover:text-white transition-colors cursor-pointer"
                >
                  Ships &amp; Roster
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ships-strikecraft')}
                  className="py-1 hover:text-white transition-colors cursor-pointer"
                >
                  Strike Craft
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('ships-officers')}
                  className="py-1 hover:text-white transition-colors cursor-pointer"
                >
                  Officers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="py-1 hover:text-white transition-colors cursor-pointer"
                >
                  FAQ (26 Q&amp;As)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-label text-xs font-bold tracking-[0.16em] text-[#FF9645] uppercase">
              Official Links
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#C4CBD6]">
              <li>
                <a
                  href={WON_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 hover:text-[#FFC47E] transition-colors"
                >
                  <span>WarOfNova.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={WON_LINKS.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 hover:text-[#FFC47E] transition-colors"
                >
                  <span>Revolving Games YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={download.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 font-semibold text-[#FF9645] hover:text-[#FFC47E] transition-colors"
                >
                  <span>{download.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#888D99]">
          <p>War of Nova Command Wiki · Revolving Games</p>
          <p>iOS App Store · Google Play · WarOfNova.com</p>
        </div>
      </div>
    </footer>
  );
};
