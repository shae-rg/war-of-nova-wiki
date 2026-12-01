import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS, FaqCategory } from '../data/wikiData';

type CategoryFilter = 'all' | FaqCategory['id'];
type ModeFilter = 'all' | 'war-of-nova' | 'air-raid';

export const FaqPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [modeFilter, setModeFilter] = useState<ModeFilter>('all');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);
  const [allExpanded, setAllExpanded] = useState(false);

  const modeFilteredItems = useMemo(() => {
    if (modeFilter === 'all') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.mode === modeFilter);
  }, [modeFilter]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return modeFilteredItems.filter((item) => {
      const matchCat = activeCategory === 'all' || item.categoryId === activeCategory;
      const matchQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeCategory, modeFilteredItems, query]);

  const isSearching = query.trim().length > 0;
  const wonCount = FAQ_ITEMS.filter((i) => i.mode === 'war-of-nova').length;
  const airRaidCount = FAQ_ITEMS.filter((i) => i.mode === 'air-raid').length;

  const toggleItem = (id: string) => {
    if (allExpanded) {
      setAllExpanded(false);
      setOpenIds(filteredItems.map((item) => item.id).filter((itemId) => itemId !== id));
      return;
    }
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setAllExpanded(false);
      setOpenIds([]);
    } else {
      setAllExpanded(true);
    }
  };

  const visibleCategories = FAQ_CATEGORIES.filter((cat) =>
    filteredItems.some((item) => item.categoryId === cat.id)
  );

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Header */}
      <section className="pt-8 sm:pt-12">
        <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
          Field Manual · Knowledge Base
        </p>
        <h1 className="won-heading-gradient mt-2.5 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.12]">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 max-w-[68ch] text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
          Answers across both War of Nova 4X and Air Raid—covering Fuel, Outposts, Tile Cap, Strike Craft, Officers, Ship Mastery, seasonal carryover, and shared rewards.
        </p>
      </section>

      {/* Mode Switcher + Search + Category Controls */}
      <section className="space-y-4">
        <div
          role="tablist"
          aria-label="Filter FAQ by game mode"
          className="inline-flex w-full sm:w-auto flex-wrap border border-white/15 bg-[#12141B] p-1"
        >
          {(
            [
              { id: 'all', label: `All (${FAQ_ITEMS.length})` },
              { id: 'war-of-nova', label: `War of Nova 4X (${wonCount})` },
              { id: 'air-raid', label: `Air Raid (${airRaidCount})` },
            ] as const
          ).map((tab) => {
            const active = modeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setModeFilter(tab.id);
                  setActiveCategory('all');
                }}
                className={`flex-1 sm:flex-none min-h-[42px] px-4 py-2 font-label text-sm font-bold tracking-[0.1em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                  active ? 'won-amber-btn' : 'text-[#C4CBD6] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-lg">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888D99]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g., fuel, outposts, seasons, officers, 104)..."
              aria-label="Search FAQ questions"
              className="min-h-[48px] w-full border border-white/18 bg-[#12141B] pl-10 pr-4 text-base text-white placeholder:text-[#888D99] focus:border-[#FF9645] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="font-mono text-sm font-semibold text-[#FF9645] tabular-nums">
              {filteredItems.length} / {modeFilteredItems.length} Questions
            </span>
            <button
              type="button"
              onClick={toggleAll}
              className="min-h-[44px] border border-white/20 bg-[#14161E] px-4 py-2 font-label text-sm font-bold tracking-[0.1em] text-white uppercase transition-colors hover:border-[#FF9645] whitespace-nowrap cursor-pointer"
            >
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>

        <div role="tablist" aria-label="FAQ categories" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`min-h-[42px] px-4 py-2 font-label text-sm font-bold tracking-[0.1em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
              activeCategory === 'all'
                ? 'border border-[#FF9645] bg-[#FF9645]/15 text-[#FFC47E]'
                : 'border border-white/15 bg-[#14161E] text-[#C4CBD6] hover:border-[#FF9645] hover:text-white'
            }`}
          >
            All Topics ({modeFilteredItems.length})
          </button>

          {FAQ_CATEGORIES.map((cat) => {
            const count = modeFilteredItems.filter((item) => item.categoryId === cat.id).length;
            if (count === 0) return null;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[42px] px-4 py-2 font-label text-sm font-bold tracking-[0.1em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border border-[#FF9645] bg-[#FF9645]/15 text-[#FFC47E]'
                    : 'border border-white/15 bg-[#14161E] text-[#C4CBD6] hover:border-[#FF9645] hover:text-white'
                }`}
              >
                {cat.shortLabel} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Accordion Groups */}
      <section className="space-y-10">
        {visibleCategories.length === 0 ? (
          <div className="border border-white/12 bg-[#14161E] p-10 text-center">
            <p className="text-base text-[#C4CBD6]">
              No matching answers found for &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setModeFilter('all');
                setActiveCategory('all');
              }}
              className="mt-4 min-h-[44px] border border-[#FF9645] px-5 py-2 font-label text-sm font-bold tracking-[0.12em] text-[#FFC47E] uppercase hover:bg-[#FF9645]/10 cursor-pointer"
            >
              Clear Search &amp; Filters
            </button>
          </div>
        ) : (
          visibleCategories.map((cat) => {
            const groupItems = filteredItems.filter((item) => item.categoryId === cat.id);
            return (
              <div key={cat.id}>
                <h2 className="border-b border-[#FF9645]/30 pb-2.5 font-label text-sm font-bold tracking-[0.18em] text-[#FF9645] uppercase">
                  {cat.label}
                </h2>

                <div className="mt-4 space-y-3">
                  {groupItems.map((item) => {
                    const isOpen = allExpanded || isSearching || openIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`border transition-colors ${
                          isOpen
                            ? 'border-[#FF9645] bg-[#161923]'
                            : item.pendingConfirmation
                              ? 'border-[#FFC47E]/35 bg-[#14161E]'
                              : 'border-white/12 bg-[#14161E]'
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleItem(item.id)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                        >
                          <div>
                            <span className="block font-label text-xs font-bold tracking-[0.16em] text-[#A5A6AC] uppercase">
                              {item.mode === 'war-of-nova' ? 'War of Nova 4X' : 'Air Raid'}
                              {item.pendingConfirmation ? ' · Pending Confirmation' : ''}
                            </span>
                            <span className="mt-1 block text-base sm:text-[17px] font-semibold leading-snug text-white">
                              {item.question}
                            </span>
                          </div>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-[#FF9645] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isOpen && (
                          <div className="border-t border-white/10 px-5 py-4 text-base leading-relaxed text-[#D2D8E2]">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
};
