import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  getSmartDownloadInfo,
  HOME_DIRECTORY_CARDS,
  HOME_SPOTLIGHT_SHIPS,
  WikiRoute,
  WON_LINKS,
} from '../data/wikiData';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (route: WikiRoute) => void;
}

type DirectoryFilter = 'all' | 'won' | 'airraid' | 'shared';

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [dirFilter, setDirFilter] = useState<DirectoryFilter>('all');
  const download = getSmartDownloadInfo();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % HOME_SPOTLIGHT_SHIPS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const activeShip = HOME_SPOTLIGHT_SHIPS[spotlightIndex];
  const filteredDirectory =
    dirFilter === 'all'
      ? HOME_DIRECTORY_CARDS
      : HOME_DIRECTORY_CARDS.filter((card) => card.group === dirFilter);

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Section 1: Hero & Interactive Fleet Spotlight */}
      <section className="relative pt-8 sm:pt-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
              Official Game Wiki · Revolving Games
            </p>
            <h1 className="won-heading-gradient mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] uppercase">
              War of Nova Command Wiki
            </h1>
            <p className="mt-4 font-label text-xl sm:text-2xl font-bold text-[#FFC47E] leading-snug">
              4X Galactic Strategy MMO &amp; Air Raid Fleet Combat
            </p>
            <p className="mt-4 max-w-[62ch] text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
              Your complete reference for the War of Nova universe. Explore the eight warring factions and seasonal 4X strategy systems—or jump straight into{' '}
              <strong className="font-semibold text-white">Air Raid</strong>, the fast-paced highway combat mode built right inside War of Nova.
            </p>
            <p className="mt-3 max-w-[62ch] text-sm sm:text-base leading-relaxed text-[#A5A6AC]">
              One account, one fleet: your Ships, Ship Mastery, Officers, Gold, and Homeworld upgrades connect across both experiences.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('air-raid')}
                className="won-amber-btn won-chamfer-sm inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 font-label text-base font-bold tracking-[0.12em] uppercase transition-all cursor-pointer"
              >
                <span>Air Raid: Getting Started</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={download.href}
                target="_blank"
                rel="noopener noreferrer"
                className="won-chamfer-sm inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/20 bg-white/[0.04] px-6 py-3 font-label text-base font-bold tracking-[0.12em] text-white uppercase transition-colors hover:border-[#FF9645] hover:bg-[#FF9645]/10"
              >
                <span>{download.label}</span>
                <ArrowUpRight className="h-4 w-4 text-[#FF9645]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Interactive Fleet Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="won-chamfer relative flex h-full flex-col justify-between border border-[#FF9645]/30 bg-gradient-to-b from-[#1C1E28] to-[#12141B] p-6">
              <div className="h-[2px] w-full won-beam-amber absolute top-0 left-0" />

              <div className="flex items-center justify-between gap-4 text-xs font-label font-bold tracking-[0.18em] uppercase">
                <span className="text-[#FF9645]">Fleet Spotlight</span>
                <span className="text-[#6AFFA2]">{activeShip.rarity}</span>
              </div>

              <div className="my-5 flex h-56 sm:h-64 items-center justify-center bg-[radial-gradient(circle_at_50%_48%,rgba(255,150,69,0.14),transparent_68%)] p-3">
                <SafeImage
                  key={activeShip.id}
                  src={activeShip.image}
                  alt={activeShip.name}
                  className="max-h-full max-w-full object-contain drop-shadow-[0_16px_26px_rgba(0,0,0,0.7)]"
                />
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl font-bold tracking-wide text-white uppercase">
                      {activeShip.name}
                    </h2>
                    <p className="mt-0.5 text-sm text-[#A5A6AC]">{activeShip.role}</p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSpotlightIndex(
                          (prev) => (prev - 1 + HOME_SPOTLIGHT_SHIPS.length) % HOME_SPOTLIGHT_SHIPS.length
                        )
                      }
                      aria-label="Previous spotlight ship"
                      className="flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#FF9645] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSpotlightIndex((prev) => (prev + 1) % HOME_SPOTLIGHT_SHIPS.length)
                      }
                      aria-label="Next spotlight ship"
                      className="flex h-10 w-10 items-center justify-center border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#FF9645] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {HOME_SPOTLIGHT_SHIPS.map((ship, idx) => (
                      <button
                        key={ship.id}
                        type="button"
                        onClick={() => setSpotlightIndex(idx)}
                        aria-label={`Preview ${ship.name}`}
                        className={`h-2 w-7 transition-colors cursor-pointer ${
                          idx === spotlightIndex
                            ? 'bg-[#FF9645]'
                            : 'bg-white/20 hover:bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('ships')}
                    className="font-label text-xs font-bold tracking-[0.14em] text-[#FFC47E] uppercase hover:text-white transition-colors cursor-pointer"
                  >
                    Inspect All Ships →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="h-[1px] border-0 won-beam-amber opacity-55" />

      {/* Section 2: Official War of Nova Trailer & Core Pillars */}
      <section>
        <div className="max-w-2xl">
          <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#6AFFA2] uppercase">
            Official Trailer · Two Ways to Command
          </p>
          <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
            Inside War of Nova
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-[#A5A6AC]">
            Watch the official trailer and see how 4X Galactic Strategy, Air Raid highway combat, and shared fleet progression work together.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-video w-full overflow-hidden border border-[#FF9645]/30 bg-[#0B0C10]">
              <iframe
                src={WON_LINKS.trailerEmbed}
                title="War of Nova Official Trailer"
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="border border-white/10 bg-[#14161E] p-5">
              <p className="font-label text-xs font-bold tracking-[0.18em] text-[#6AFFA2] uppercase">
                01. 4X Galactic Strategy
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-white uppercase">
                8 Factions &amp; Guild Warfare
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#C4CBD6]">
                Explore star systems, expand outposts, exploit resource zones, and battle rival alliances across seasonal galactic campaigns.
              </p>
            </div>

            <div className="border border-white/10 bg-[#14161E] p-5">
              <p className="font-label text-xs font-bold tracking-[0.18em] text-[#FF9645] uppercase">
                02. Air Raid Mode
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-white uppercase">
                Fast Highway Fleet Combat
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#C4CBD6]">
                Deploy a five-ship squadron from your Command Center, steer through Troop and Choice Gates, and defeat enemy swarms along your Homeworld highway.
              </p>
            </div>

            <div className="border border-white/10 bg-[#14161E] p-5">
              <p className="font-label text-xs font-bold tracking-[0.18em] text-[#FFC47E] uppercase">
                03. Shared Progression
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-white uppercase">
                One Fleet Across Every Mode
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#C4CBD6]">
                Gold, Ship Mastery, Officers, and Homeworld upgrades earned in Air Raid power up your roster across the entire War of Nova game.
              </p>
            </div>
          </div>
        </div>
      </section>

      <hr className="h-[1px] border-0 won-beam-amber opacity-55" />

      {/* Section 3: Filterable Field Manual Directory */}
      <section>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
              Field Manual Directory
            </p>
            <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
              Explore the Wiki
            </h2>
            <p className="mt-2 text-base text-[#A5A6AC]">
              Jump directly to any War of Nova or Air Raid guide below.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter wiki guides"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                { id: 'all', label: 'All Guides' },
                { id: 'won', label: 'War of Nova 4X' },
                { id: 'airraid', label: 'Air Raid' },
                { id: 'shared', label: 'Shared Systems' },
              ] as const
            ).map((tab) => {
              const active = dirFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDirFilter(tab.id)}
                  className={`min-h-[42px] px-4 py-2 font-label text-sm font-bold tracking-[0.1em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'won-amber-btn'
                      : 'border border-white/15 bg-[#14161E] text-[#C4CBD6] hover:border-[#FF9645] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDirectory.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.route)}
              className={`won-chamfer group flex flex-col justify-between border p-6 text-left transition-all hover:-translate-y-0.5 cursor-pointer ${
                card.upcoming
                  ? 'border-white/10 bg-[#12141B] hover:border-white/30'
                  : 'border-white/12 bg-[#14161E] hover:border-[#FF9645]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-label text-xs font-bold tracking-[0.16em] uppercase">
                  <span className={card.upcoming ? 'text-[#888D99]' : 'text-[#FF9645]'}>
                    Section {card.code}
                  </span>
                  <span className="text-[#A5A6AC]">{card.categoryLabel}</span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-white leading-snug">
                  {card.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-relaxed text-[#C4CBD6]">
                  {card.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-label text-sm font-bold tracking-[0.12em] uppercase">
                <span className={card.upcoming ? 'text-[#A5A6AC]' : 'text-[#6AFFA2]'}>
                  {card.ctaLabel}
                </span>
                <ArrowRight
                  className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${
                    card.upcoming ? 'text-[#A5A6AC]' : 'text-[#6AFFA2]'
                  }`}
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
