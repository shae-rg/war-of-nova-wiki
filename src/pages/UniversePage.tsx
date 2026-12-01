import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  CONNECTED_ECOSYSTEM_CARDS,
  FOUR_X_PILLARS,
  WAR_OF_NOVA_FACTIONS,
  WikiRoute,
} from '../data/wikiData';
import {
  COMBAT_KEY_PHRASES,
  COMBAT_RULES,
  INFRASTRUCTURE_BUILDINGS,
  MAP_AND_MOVEMENT_CARDS,
  RESOURCES_AND_CURRENCIES,
  SEASONAL_PROGRESSION_INFO,
  TECH_TREE_OPERATIONS,
  TECH_TREE_SECTIONS,
  TILE_MECHANICS,
} from '../data/warOfNovaSystems';

interface UniversePageProps {
  subView: 'lore' | 'economy' | 'combat';
  onNavigate: (route: WikiRoute) => void;
}

export const UniversePage: React.FC<UniversePageProps> = ({ subView, onNavigate }) => {
  const [selectedFactionIdx, setSelectedFactionIdx] = useState(0);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState<string>('all');

  const activeFaction = WAR_OF_NOVA_FACTIONS[selectedFactionIdx];

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return COMBAT_KEY_PHRASES.filter((item) => {
      const okCat = glossaryCategory === 'all' || item.category === glossaryCategory;
      const okQ =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [glossaryCategory, glossaryQuery]);

  return (
    <div className="space-y-14 sm:space-y-16">
      {/* Compact Sub-View Switcher (keeps mobile pages clean and focused) */}
      <div className="pt-6 sm:pt-8">
        <div
          role="tablist"
          aria-label="War of Nova 4X sections"
          className="inline-flex w-full sm:w-auto flex-wrap border border-white/15 bg-[#12141B] p-1"
        >
          {(
            [
              { id: 'lore', route: 'universe' as WikiRoute, label: 'Lore & Factions' },
              { id: 'economy', route: 'universe-economy' as WikiRoute, label: 'Base & Economy' },
              { id: 'combat', route: 'universe-combat' as WikiRoute, label: 'Combat & Seasons' },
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
       * SUB-VIEW 1: LORE & 8 FACTIONS
       * ==================================================================== */}
      {subView === 'lore' && (
        <div className="space-y-16">
          <section>
            <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
              War of Nova · Galactic 4X Strategy MMO
            </p>
            <h1 className="won-heading-gradient mt-2.5 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.12]">
              The Galaxy at War
            </h1>
            <p className="mt-4 max-w-[68ch] text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
              War of Nova blends deep 4X space strategy with fast tactical combat—rewarding long-term empire planning, guild diplomacy, seasonal territory wars, and fleet mastery.
            </p>

            <div className="won-chamfer mt-8 border border-[#FF9645]/30 bg-gradient-to-br from-[#1C1E28] to-[#13151D] p-6 sm:p-8">
              <p className="font-label text-xs sm:text-sm font-bold tracking-[0.18em] text-[#FFC47E] uppercase">
                Lore Briefing · The Ancient Artifact
              </p>
              <p className="mt-3 max-w-[74ch] text-base sm:text-lg leading-relaxed text-[#F1F5F9]">
                In a galaxy torn by conflict, a powerful ancient artifact has resurfaced—capable of turning the tide of any battle. Eight factions across the universe have risen in pursuit, splitting into warring alliances. Whether driven by ambition, survival, or vengeance, choose your side and claim control over the cosmos.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FOUR_X_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="won-chamfer-sm border border-white/12 bg-[#14161E] p-6"
                >
                  <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#FF9645] tabular-nums">
                    {pillar.number} · 4X PILLAR
                  </p>
                  <h2 className="mt-2 font-display text-lg font-bold text-white uppercase">
                    {pillar.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#C4CBD6]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-emerald opacity-55" />

          {/* Interactive 8-Faction Codex */}
          <section>
            <div className="max-w-2xl">
              <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#6AFFA2] uppercase">
                Choose Your Allegiance · 8 Playable Factions
              </p>
              <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                Factions of War of Nova
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#A5A6AC]">
                Each of the eight factions represents a distinct philosophy, governance structure, and strategic identity. Select any faction below to inspect its dossier.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="War of Nova factions"
              className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
            >
              {WAR_OF_NOVA_FACTIONS.map((faction, idx) => {
                const active = idx === selectedFactionIdx;
                return (
                  <button
                    key={faction.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedFactionIdx(idx)}
                    className={`min-h-[48px] px-4 py-2.5 font-label text-sm sm:text-base font-bold tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                      active
                        ? 'won-amber-btn'
                        : 'border border-white/15 bg-[#14161E] text-[#C4CBD6] hover:border-[#FF9645] hover:text-white'
                    }`}
                  >
                    {faction.shortName}
                  </button>
                );
              })}
            </div>

            <div className="won-chamfer mt-5 border border-[#FF9645]/30 bg-gradient-to-b from-[#1B1D27] to-[#12141B] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-label text-sm font-bold tracking-[0.18em] text-[#6AFFA2] uppercase">
                  {activeFaction.archetype}
                </span>
                <span className="font-mono text-sm text-[#FF9645] tabular-nums">
                  Faction {String(selectedFactionIdx + 1).padStart(2, '0')} / 08
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold text-white uppercase">
                {activeFaction.name}
              </h3>

              <p className="mt-4 max-w-[70ch] text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
                {activeFaction.description}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-label text-xs font-bold tracking-[0.18em] text-[#FF9645] uppercase">
                    Governance
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    {activeFaction.governance}
                  </p>
                </div>
                <div>
                  <p className="font-label text-xs font-bold tracking-[0.18em] text-[#FF9645] uppercase">
                    Strategic Identity
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    {activeFaction.playstyle}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row sm:justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedFactionIdx(
                      (prev) =>
                        (prev - 1 + WAR_OF_NOVA_FACTIONS.length) % WAR_OF_NOVA_FACTIONS.length
                    )
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/20 bg-white/[0.04] px-5 py-2.5 font-label text-sm font-bold tracking-[0.12em] text-white uppercase hover:border-[#FF9645] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous Faction</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedFactionIdx((prev) => (prev + 1) % WAR_OF_NOVA_FACTIONS.length)
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/20 bg-white/[0.04] px-5 py-2.5 font-label text-sm font-bold tracking-[0.12em] text-white uppercase hover:border-[#FF9645] cursor-pointer"
                >
                  <span>Next Faction</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-amber opacity-55" />

          {/* Connected Ecosystem */}
          <section>
            <div className="max-w-2xl">
              <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
                Connected Ecosystem · Guilds, 4X &amp; Air Raid
              </p>
              <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                One Account Across Every System
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {CONNECTED_ECOSYSTEM_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="won-chamfer-sm flex flex-col justify-between border border-white/12 bg-[#14161E] p-6"
                >
                  <div>
                    <p className="font-label text-xs font-bold tracking-[0.18em] text-[#FF9645] uppercase">
                      {card.kicker}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold text-white leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#C4CBD6]">
                      {card.description}
                    </p>
                  </div>
                  <p className="mt-6 border-t border-white/10 pt-4 font-label text-xs font-bold tracking-[0.14em] text-[#6AFFA2] uppercase">
                    {card.highlight}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('universe-economy')}
                className="won-amber-btn won-chamfer-sm inline-flex min-h-[46px] items-center justify-center gap-2 px-6 py-3 font-label text-sm font-bold tracking-[0.12em] uppercase cursor-pointer"
              >
                <span>Next: Base, Resources &amp; Tech Tree</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('universe-combat')}
                className="won-chamfer-sm inline-flex min-h-[46px] items-center justify-center gap-2 border border-white/20 bg-white/[0.04] px-6 py-3 font-label text-sm font-bold tracking-[0.12em] text-white uppercase hover:border-[#FF9645] cursor-pointer"
              >
                <span>4X Combat &amp; Seasons</span>
                <ArrowRight className="h-4 w-4 text-[#FF9645]" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* =====================================================================
       * SUB-VIEW 2: BASE INFRASTRUCTURE, RESOURCES, TILES & TECH TREE
       * ==================================================================== */}
      {subView === 'economy' && (
        <div className="space-y-16">
          {/* Station Infrastructure & Squadrons */}
          <section>
            <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
              4X Basics · Station Operations
            </p>
            <h1 className="won-heading-gradient mt-2.5 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.12]">
              Base, Resources &amp; Tech Tree
            </h1>
            <p className="mt-4 max-w-[68ch] text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
              Your Base Station infrastructure drives hourly resource production, Strike Craft fabrication and repairs, and your military Squadron capacity—expanding from one starting Squadron up to three dedicated Squadron Hubs.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INFRASTRUCTURE_BUILDINGS.map((b) => (
                <div
                  key={b.name}
                  className="border border-white/12 bg-[#14161E] p-5"
                >
                  <p className="font-label text-xs font-bold tracking-[0.16em] text-[#FF9645] uppercase">
                    {b.category}
                  </p>
                  <h2 className="mt-1.5 font-display text-base font-bold text-white uppercase">
                    {b.name}
                  </h2>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#C4CBD6]">
                    {b.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-emerald opacity-55" />

          {/* Resources & Currencies */}
          <section>
            <div className="max-w-2xl">
              <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#6AFFA2] uppercase">
                Galactic Economy
              </p>
              <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                Resources &amp; Currencies
              </h2>
              <p className="mt-2 text-base text-[#A5A6AC]">
                Four primary harvestable resources, Helion for active Tech Operations, and three core currencies power your progression.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
              {RESOURCES_AND_CURRENCIES.map((res) => (
                <div
                  key={res.name}
                  className="won-chamfer-sm border border-white/12 bg-[#14161E] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-white uppercase">
                      {res.name}
                    </h3>
                    <span
                      className={`font-label text-xs font-bold tracking-[0.16em] uppercase ${
                        res.tier === 'Special Resource'
                          ? 'text-[#6AFFA2]'
                          : res.tier === 'Currency'
                            ? 'text-[#FFC47E]'
                            : 'text-[#A5A6AC]'
                      }`}
                    >
                      {res.tier}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#A5A6AC]">{res.source}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#D2D8E2]">{res.usage}</p>
                </div>
              ))}
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-amber opacity-55" />

          {/* Hex Tiles & Influence */}
          <section>
            <div className="max-w-2xl">
              <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
                Territorial Expansion
              </p>
              <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                Hex Tiles &amp; Influence Levels
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
              {TILE_MECHANICS.map((tile) => (
                <div key={tile.title} className="border border-white/12 bg-[#14161E] p-6">
                  <h3 className="font-display text-base sm:text-lg font-bold text-white uppercase">
                    {tile.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#C4CBD6]">
                    {tile.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-emerald opacity-55" />

          {/* Operations Tech Tree */}
          <section>
            <div className="max-w-3xl">
              <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#6AFFA2] uppercase">
                Strategic Customization
              </p>
              <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                The Operations Tech Tree
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#D2D8E2]">
                Consume accumulated Influence from captured tiles, Guild activity, or Faction control to level up the Operations Tech Tree and earn Upgrade Points. Unlock Passive stat nodes or Active Operations fueled by regenerating{' '}
                <strong className="font-semibold text-white">Helion</strong>. You can reset the tree once every 24 hours to reallocate points (some permanent nodes remain active).
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TECH_TREE_SECTIONS.map((sec) => (
                <div
                  key={sec.name}
                  className="won-chamfer-sm border border-[#FF9645]/25 bg-[#14161E] p-5"
                >
                  <p className="font-mono text-xs font-semibold text-[#FF9645] uppercase tabular-nums">
                    Unlocks {sec.unlockLevel}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white uppercase">
                    {sec.name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#C4CBD6]">
                    {sec.focus}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 border border-white/12 bg-[#12141B] p-5">
              <p className="font-label text-xs font-bold tracking-[0.18em] text-[#FFC47E] uppercase">
                Active Tech-Tree Operations
              </p>
              <p className="mt-2 text-base font-medium text-[#E8ECF2] leading-relaxed">
                {TECH_TREE_OPERATIONS.join(' · ')}
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('universe-combat')}
                className="won-amber-btn won-chamfer-sm inline-flex min-h-[46px] items-center justify-center gap-2 px-6 py-3 font-label text-sm font-bold tracking-[0.12em] uppercase cursor-pointer"
              >
                <span>Next: 4X Combat, Map &amp; Seasons</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* =====================================================================
       * SUB-VIEW 3: 4X COMBAT, KEY PHRASES, GALAXY MAP & SEASONAL PROGRESSION
       * ==================================================================== */}
      {subView === 'combat' && (
        <div className="space-y-16">
          {/* BattleGroups & 4X Combat */}
          <section>
            <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
              4X Warfare · Fleet Engagements
            </p>
            <h1 className="won-heading-gradient mt-2.5 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.12]">
              Combat, Galaxy Map &amp; Seasons
            </h1>
            <p className="mt-4 max-w-[68ch] text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
              Configure BattleGroups inside your Base Station, expand operational reach with Outposts and Guild Bastions, and plan for seasonal resets.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {COMBAT_RULES.map((rule) => (
                <div
                  key={rule.title}
                  className="won-chamfer-sm border border-white/12 bg-[#14161E] p-6"
                >
                  <h2 className="font-display text-lg font-bold text-white uppercase">
                    {rule.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#C4CBD6]">
                    {rule.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-emerald opacity-55" />

          {/* Searchable Combat Key Phrases Glossary */}
          <section>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#6AFFA2] uppercase">
                  Tactical Reference · {COMBAT_KEY_PHRASES.length} Terms
                </p>
                <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                  Combat Key Phrases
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
                    value={glossaryQuery}
                    onChange={(e) => setGlossaryQuery(e.target.value)}
                    placeholder="Filter key phrases..."
                    aria-label="Search combat key phrases"
                    className="min-h-[44px] w-full sm:w-56 border border-white/15 bg-[#12141B] pl-10 pr-4 text-sm text-white placeholder:text-[#888D99] focus:border-[#FF9645] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(['all', 'Damage', 'Control', 'Turn & Trigger', 'Targeting'] as const).map(
                    (cat) => {
                      const active = glossaryCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setGlossaryCategory(cat)}
                          className={`min-h-[42px] px-3.5 py-2 font-label text-xs sm:text-sm font-bold tracking-[0.1em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'won-amber-btn'
                              : 'border border-white/15 bg-[#14161E] text-[#C4CBD6] hover:border-[#FF9645] hover:text-white'
                          }`}
                        >
                          {cat === 'all' ? 'All' : cat}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredGlossary.map((item) => (
                <div
                  key={item.term}
                  className="border border-white/12 bg-[#14161E] p-5"
                >
                  <p className="font-label text-xs font-bold tracking-[0.16em] text-[#FF9645] uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-white">
                    {item.term}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#C4CBD6]">
                    {item.definition}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-amber opacity-55" />

          {/* Galaxy Map, Movement Range, Outposts & Bastions */}
          <section>
            <div className="max-w-2xl">
              <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
                Strategic Navigation
              </p>
              <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                Galaxy Map &amp; Movement Range
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
              {MAP_AND_MOVEMENT_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="won-chamfer-sm border border-white/12 bg-[#14161E] p-6"
                >
                  <p className="font-label text-xs font-bold tracking-[0.18em] text-[#6AFFA2] uppercase">
                    {card.kicker}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white uppercase">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#C4CBD6]">
                    {card.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-emerald opacity-55" />

          {/* Seasonal Progression & Carryover Matrix */}
          <section>
            <div className="max-w-3xl">
              <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#6AFFA2] uppercase">
                {SEASONAL_PROGRESSION_INFO.duration} · {SEASONAL_PROGRESSION_INFO.transition}
              </p>
              <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                Seasonal Progression &amp; Carryover
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#D2D8E2]">
                {SEASONAL_PROGRESSION_INFO.summary}
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="won-chamfer-sm border border-[#6AFFA2]/35 bg-[#14161E] p-6">
                <p className="font-label text-sm font-bold tracking-[0.18em] text-[#6AFFA2] uppercase">
                  Retained Between Seasons
                </p>
                <ul className="mt-4 space-y-2.5 text-base text-[#E8ECF2]">
                  {SEASONAL_PROGRESSION_INFO.retained.map((item) => (
                    <li key={item} className="border-b border-white/10 pb-2.5 last:border-0 last:pb-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="won-chamfer-sm border border-[#FF9645]/35 bg-[#14161E] p-6">
                <p className="font-label text-sm font-bold tracking-[0.18em] text-[#FFC47E] uppercase">
                  Reset Each New Season
                </p>
                <ul className="mt-4 space-y-2.5 text-base text-[#D2D8E2]">
                  {SEASONAL_PROGRESSION_INFO.reset.map((item) => (
                    <li key={item} className="border-b border-white/10 pb-2.5 last:border-0 last:pb-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
