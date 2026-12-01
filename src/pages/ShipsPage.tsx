import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { SHIPS_ROSTER, ShipRecord, WikiRoute } from '../data/wikiData';
import {
  FULL_SHIP_ROLES,
  OFFICER_AUGMENT_TABLE,
  OFFICER_ENHANCE_TABLE,
  OFFICER_RARITIES,
  OFFICER_ROLES,
  SHIP_CORE_STATS,
  STRIKE_CRAFT_RANGES,
  STRIKE_CRAFT_SIZES,
  STRIKE_CRAFT_STATS,
} from '../data/warOfNovaSystems';
import { SafeImage } from '../components/SafeImage';

interface ShipsPageProps {
  subView: 'roster' | 'strikecraft' | 'officers';
  onNavigate: (route: WikiRoute) => void;
}

type RoleFilter = 'all' | 'Assault' | 'Command' | 'Multirole';

function getRarityTextColor(rarity: ShipRecord['rarity']): string {
  switch (rarity) {
    case 'Legendary':
      return 'text-[#FFC47E]';
    case 'Epic':
      return 'text-[#C084FC]';
    case 'Upcoming':
      return 'text-[#A5A6AC]';
    default:
      return 'text-[#6AFFA2]';
  }
}

export const ShipsPage: React.FC<ShipsPageProps> = ({ subView, onNavigate }) => {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedShipId, setSelectedShipId] = useState<string>(SHIPS_ROSTER[0].id);

  const filteredShips = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SHIPS_ROSTER.filter((ship) => {
      const matchesRole = roleFilter === 'all' || ship.role === roleFilter;
      const matchesQuery =
        !q ||
        ship.name.toLowerCase().includes(q) ||
        ship.role.toLowerCase().includes(q) ||
        ship.rarity.toLowerCase().includes(q) ||
        ship.description.toLowerCase().includes(q);
      return matchesRole && matchesQuery;
    });
  }, [roleFilter, searchQuery]);

  const activeShip =
    filteredShips.find((s) => s.id === selectedShipId) || filteredShips[0] || null;
  const activeIdx = activeShip
    ? filteredShips.findIndex((s) => s.id === activeShip.id)
    : -1;

  const stepShip = (delta: number) => {
    if (!filteredShips.length) return;
    const nextIdx = (activeIdx + delta + filteredShips.length) % filteredShips.length;
    setSelectedShipId(filteredShips[nextIdx].id);
  };

  return (
    <div className="space-y-14 sm:space-y-16">
      {/* Clean Sub-Tab Switcher for Ships, Strike Craft & Officers */}
      <div className="pt-6 sm:pt-8">
        <div
          role="tablist"
          aria-label="Fleet systems sections"
          className="inline-flex w-full sm:w-auto flex-wrap border border-white/15 bg-[#12141B] p-1"
        >
          {(
            [
              { id: 'roster', route: 'ships' as WikiRoute, label: 'Ships & Roster' },
              { id: 'strikecraft', route: 'ships-strikecraft' as WikiRoute, label: 'Strike Craft' },
              { id: 'officers', route: 'ships-officers' as WikiRoute, label: 'Officers' },
            ] as const
          ).map((tab) => {
            const active = subView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onNavigate(tab.route)}
                className={`flex-1 sm:flex-none min-h-[44px] px-4 sm:px-5 py-2 font-label text-sm font-bold tracking-[0.1em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                  active ? 'won-amber-btn' : 'text-[#C4CBD6] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
       * SUB-VIEW 1: SHIPS, 5 ROLES, 5 CORE STATS & INTERACTIVE ROSTER
       * ==================================================================== */}
      {subView === 'roster' && (
        <div className="space-y-14 sm:space-y-16">
          <section>
            <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
              Shared Fleet Systems · War of Nova &amp; Air Raid
            </p>
            <h1 className="won-heading-gradient mt-2.5 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.12]">
              Ships &amp; Upgrades
            </h1>
            <p className="mt-4 max-w-[68ch] text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
              Ships are the backbone of both your 4X BattleGroups and your five-ship Air Raid squadron. Each ship houses Strike Craft, up to four Officers, and upgrades via{' '}
              <strong className="font-semibold text-white">Ship Mastery</strong>—unlocking Tier 2 and Tier 3 abilities that carry across seasons.
            </p>

            {/* All 5 Ship Roles */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {FULL_SHIP_ROLES.map((cls) => (
                <div
                  key={cls.role}
                  className="won-chamfer-sm border border-white/12 bg-[#14161E] p-5"
                >
                  <p className="font-label text-xs font-bold tracking-[0.16em] text-[#FF9645] uppercase">
                    {cls.subtitle}
                  </p>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-white uppercase">
                    {cls.role}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#C4CBD6]">
                    {cls.description}
                  </p>
                </div>
              ))}
            </div>

            {/* 5 Ship Core Stats */}
            <div className="mt-6 border border-white/12 bg-[#12141B] p-6">
              <p className="font-label text-xs font-bold tracking-[0.18em] text-[#6AFFA2] uppercase">
                Ship Performance Stats
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {SHIP_CORE_STATS.map((item) => (
                  <div key={item.stat}>
                    <h3 className="font-display text-sm font-bold text-white uppercase">
                      {item.stat}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A5A6AC]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-amber opacity-55" />

          {/* Interactive Ship Database */}
          <section>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#6AFFA2] uppercase">
                  Warship Registry · {SHIPS_ROSTER.length - 1} Active Hulls
                </p>
                <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                  Ship Database
                </h2>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888D99]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ships..."
                    aria-label="Search ships by name or class"
                    className="min-h-[44px] w-full sm:w-56 border border-white/15 bg-[#12141B] pl-10 pr-4 text-sm text-white placeholder:text-[#888D99] focus:border-[#FF9645] focus:outline-none"
                  />
                </div>

                <div role="tablist" aria-label="Filter ships by class" className="flex flex-wrap gap-1.5">
                  {(['all', 'Assault', 'Command', 'Multirole'] as const).map((role) => {
                    const active = roleFilter === role;
                    return (
                      <button
                        key={role}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setRoleFilter(role)}
                        className={`min-h-[44px] px-4 py-2 font-label text-sm font-bold tracking-[0.1em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'won-amber-btn'
                            : 'border border-white/15 bg-[#14161E] text-[#C4CBD6] hover:border-[#FF9645] hover:text-white'
                        }`}
                      >
                        {role === 'all' ? 'All' : role}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {activeShip ? (
              <div className="won-chamfer mt-7 border border-[#FF9645]/30 bg-gradient-to-b from-[#1A1C26] to-[#12141B] p-6 sm:p-8">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="won-chamfer-sm flex h-64 sm:h-80 items-center justify-center border border-[#FF9645]/25 bg-[radial-gradient(circle_at_50%_48%,rgba(255,150,69,0.16),#0D0F14_72%)] p-6 lg:col-span-6">
                    {activeShip.isComingSoon ? (
                      <div className="text-center px-4">
                        <p className="font-label text-xs font-bold tracking-[0.2em] text-[#FF9645] uppercase">
                          Orbital Shipyard
                        </p>
                        <p className="mt-2 font-display text-2xl font-bold text-white uppercase">
                          More Ships Coming Soon
                        </p>
                        <p className="mt-2 text-sm text-[#A5A6AC]">
                          Additional War of Nova hulls deploying in upcoming updates.
                        </p>
                      </div>
                    ) : (
                      <SafeImage
                        key={activeShip.id}
                        src={activeShip.image}
                        alt={activeShip.name}
                        className="max-h-full max-w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.72)]"
                      />
                    )}
                  </div>

                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-2 font-label text-sm font-bold tracking-[0.18em] uppercase">
                      <span className={getRarityTextColor(activeShip.rarity)}>
                        {activeShip.rarity}
                      </span>
                      <span className="text-white/30" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#A5A6AC]">{activeShip.role}</span>
                    </div>

                    <h3 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-white uppercase">
                      {activeShip.name}
                    </h3>

                    <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
                      {activeShip.description}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                      <div>
                        <p className="font-label text-xs font-bold tracking-[0.18em] text-[#FF9645] uppercase">
                          Ship Class
                        </p>
                        <p className="mt-1 text-base font-bold text-white">{activeShip.role}</p>
                      </div>
                      <div>
                        <p className="font-label text-xs font-bold tracking-[0.18em] text-[#FF9645] uppercase">
                          Upgrade System
                        </p>
                        <p className="mt-1 text-base font-bold text-white">{activeShip.upgrade}</p>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <span className="font-mono text-sm font-semibold text-[#FF9645] tabular-nums">
                        {String(activeIdx + 1).padStart(2, '0')} /{' '}
                        {String(filteredShips.length).padStart(2, '0')}
                      </span>

                      <div className="flex w-full sm:w-auto gap-2.5">
                        <button
                          type="button"
                          onClick={() => stepShip(-1)}
                          className="flex-1 sm:flex-none inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-white/20 bg-white/[0.04] px-4 py-2 font-label text-sm font-bold tracking-[0.12em] text-white uppercase hover:border-[#FF9645] cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                          <span>Previous</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => stepShip(1)}
                          className="flex-1 sm:flex-none inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-white/20 bg-white/[0.04] px-4 py-2 font-label text-sm font-bold tracking-[0.12em] text-white uppercase hover:border-[#FF9645] cursor-pointer"
                        >
                          <span>Next</span>
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-7 border border-white/12 bg-[#14161E] p-10 text-center">
                <p className="text-base text-[#C4CBD6]">No ships match your current filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setRoleFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 min-h-[42px] border border-[#FF9645] px-5 py-2 font-label text-sm font-bold tracking-[0.12em] text-[#FFC47E] uppercase hover:bg-[#FF9645]/10 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {filteredShips.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {filteredShips.map((ship) => {
                  const isSelected = activeShip?.id === ship.id;
                  return (
                    <button
                      key={ship.id}
                      type="button"
                      onClick={() => setSelectedShipId(ship.id)}
                      className={`flex flex-col items-center border p-3.5 text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#FF9645] bg-[#FF9645]/12'
                          : 'border-white/10 bg-[#12141B] hover:border-white/30'
                      }`}
                    >
                      <div className="flex h-20 w-full items-center justify-center">
                        {ship.isComingSoon ? (
                          <span className="font-label text-xs font-bold tracking-[0.16em] text-[#FF9645] uppercase">
                            Upcoming
                          </span>
                        ) : (
                          <SafeImage
                            src={ship.image}
                            alt={ship.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        )}
                      </div>
                      <span className="mt-2.5 font-display text-xs sm:text-sm font-bold text-white uppercase">
                        {ship.isComingSoon ? 'Coming Soon' : ship.name}
                      </span>
                      <span className="mt-0.5 text-xs text-[#A5A6AC]">
                        {ship.rarity} · {ship.role}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* =====================================================================
       * SUB-VIEW 2: STRIKE CRAFT (SIZES, RANGES & STATS)
       * ==================================================================== */}
      {subView === 'strikecraft' && (
        <div className="space-y-14">
          <section>
            <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#6AFFA2] uppercase">
              Squadron Units · Command Capacity
            </p>
            <h1 className="won-heading-gradient mt-2.5 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.12]">
              Strike Craft
            </h1>
            <p className="mt-4 max-w-[68ch] text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
              Strike Craft are specialized fighter units fabricated in your Base Station and loaded onto ships up to each ship&apos;s{' '}
              <strong className="font-semibold text-white">Command Capacity</strong>. After battle, damaged Strike Craft return to your Repair Bay where they can be repaired for a fraction of fabrication cost.
            </p>

            {/* 3 Unit Sizes & CP Cost */}
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {STRIKE_CRAFT_SIZES.map((unit) => (
                <div
                  key={unit.tier}
                  className="won-chamfer-sm border border-[#FF9645]/25 bg-[#14161E] p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-xs font-bold tracking-[0.16em] text-[#FF9645] uppercase">
                      {unit.role}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#6AFFA2] tabular-nums">
                      {unit.commandPoints}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-white uppercase">
                    {unit.tier}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#C4CBD6]">
                    {unit.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-amber opacity-55" />

          {/* Range Behavior */}
          <section>
            <h2 className="won-heading-gradient font-display text-2xl sm:text-3xl font-extrabold uppercase">
              Combat Range &amp; Targeting Priority
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {STRIKE_CRAFT_RANGES.map((item) => (
                <div
                  key={item.range}
                  className="border border-white/12 bg-[#14161E] p-6"
                >
                  <h3 className="font-display text-lg font-bold text-[#FFC47E] uppercase">
                    {item.range}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#D2D8E2]">
                    {item.behavior}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Strike Craft Stats */}
          <section>
            <h2 className="won-heading-gradient font-display text-2xl sm:text-3xl font-extrabold uppercase">
              Strike Craft Stats
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STRIKE_CRAFT_STATS.map((st) => (
                <div key={st.name} className="border border-white/12 bg-[#14161E] p-5">
                  <h3 className="font-display text-base font-bold text-white uppercase">
                    {st.name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#C4CBD6]">
                    {st.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =====================================================================
       * SUB-VIEW 3: OFFICERS (ROLES, RARITY, RESERVE CREW, ENHANCE & AUGMENT)
       * ==================================================================== */}
      {subView === 'officers' && (
        <div className="space-y-14">
          <section>
            <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
              Fleet Leadership · Retained Across Seasons
            </p>
            <h1 className="won-heading-gradient mt-2.5 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.12]">
              Officers &amp; Upgrades
            </h1>
            <p className="mt-4 max-w-[68ch] text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
              Each ship supports four Officer roles—adding direct stat modifiers and active skills to your BattleGroup and Air Raid deployments. Unused officers of the same type and rarity act as{' '}
              <strong className="font-semibold text-white">Reserve Crew</strong> to Enhance stats or Augment skills, with excess crew automatically refunded when transferring previously leveled officers.
            </p>

            {/* 4 Officer Roles */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {OFFICER_ROLES.map((role) => (
                <div
                  key={role.name}
                  className="won-chamfer-sm border border-white/12 bg-[#14161E] p-5"
                >
                  <p className="font-label text-xs font-bold tracking-[0.16em] text-[#6AFFA2] uppercase">
                    Officer Slot
                  </p>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-white uppercase">
                    {role.name}
                  </h2>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#C4CBD6]">
                    {role.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-emerald opacity-55" />

          {/* Officer Rarities */}
          <section>
            <h2 className="won-heading-gradient font-display text-2xl sm:text-3xl font-extrabold uppercase">
              Officer Rarity Rules
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {OFFICER_RARITIES.map((item) => (
                <div key={item.rarity} className="border border-white/12 bg-[#14161E] p-5">
                  <h3 className={`font-display text-lg font-bold uppercase ${item.tone}`}>
                    {item.rarity}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#D2D8E2]">{item.rule}</p>
                </div>
              ))}
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-amber opacity-55" />

          {/* Enhance & Augment Prerequisite + Cost Tables */}
          <section className="space-y-8">
            <div className="max-w-3xl">
              <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
                Reserve Crew Scaling
              </p>
              <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                Enhance &amp; Augment Requirements
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#D2D8E2]">
                Enhancing improves stat modifiers while Augmenting upgrades skills.{' '}
                <strong className="font-semibold text-white">
                  An Officer&apos;s Augment level can never exceed their Enhance level
                </strong>{' '}
                (you can Enhance without Augmenting, but Enhancing is always a prerequisite for each Augment tier).
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Enhance Table */}
              <div className="border border-white/12 bg-[#14161E] p-5 sm:p-6">
                <p className="font-label text-xs font-bold tracking-[0.18em] text-[#6AFFA2] uppercase">
                  Stat Upgrades · Enhance
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white uppercase">
                  Reserve Crew Required (Stat Packages)
                </h3>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/15 font-label text-xs tracking-[0.14em] text-[#A5A6AC] uppercase">
                        <th className="py-2.5 pr-4">Stat Level</th>
                        <th className="py-2.5 px-3">Rare</th>
                        <th className="py-2.5 px-3">Epic</th>
                        <th className="py-2.5 pl-3">Legendary</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 font-mono tabular-nums text-[#E8ECF2]">
                      {OFFICER_ENHANCE_TABLE.map((row) => (
                        <tr key={row.level}>
                          <td className="py-3 pr-4 font-sans font-semibold text-white">
                            {row.level}
                          </td>
                          <td className="py-3 px-3">{row.rare}</td>
                          <td className="py-3 px-3">{row.epic}</td>
                          <td className="py-3 pl-3 text-[#FFC47E]">{row.legendary}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Augment Table */}
              <div className="border border-white/12 bg-[#14161E] p-5 sm:p-6">
                <p className="font-label text-xs font-bold tracking-[0.18em] text-[#FF9645] uppercase">
                  Skill Upgrades · Augment
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white uppercase">
                  Reserve Crew Required (Skill Packages)
                </h3>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/15 font-label text-xs tracking-[0.14em] text-[#A5A6AC] uppercase">
                        <th className="py-2.5 pr-3">Skill Level</th>
                        <th className="py-2.5 px-3">Min Enhance</th>
                        <th className="py-2.5 px-3">Epic</th>
                        <th className="py-2.5 pl-3">Legendary</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 font-mono tabular-nums text-[#E8ECF2]">
                      {OFFICER_AUGMENT_TABLE.map((row) => (
                        <tr key={row.skillLevel}>
                          <td className="py-3 pr-3 font-sans font-semibold text-white">
                            {row.skillLevel}
                          </td>
                          <td className="py-3 px-3 text-[#6AFFA2]">{row.requiredStat}</td>
                          <td className="py-3 px-3">{row.epic}</td>
                          <td className="py-3 pl-3 text-[#FFC47E]">{row.legendary}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs text-[#A5A6AC]">
                  Rare officers have skills but cannot Augment them; Uncommon officers do not level up.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
