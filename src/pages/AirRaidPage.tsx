import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  DEPLOYMENT_STAGES,
  GETTING_STARTED_STEPS,
  getSmartDownloadInfo,
  HIGHWAY_MECHANICS,
  HighwayMechanicItem,
  MISSION_OBJECTIVES,
  QUICK_INTEL_ITEMS,
  WikiRoute,
} from '../data/wikiData';
import { SafeImage } from '../components/SafeImage';

interface AirRaidPageProps {
  subView: 'getting-started' | 'mechanics';
  onNavigate: (route: WikiRoute) => void;
}

type MechanicGroup = 'all' | 'troop' | 'choice' | 'items';

const TONE_STYLES: Record<
  HighwayMechanicItem['tone'],
  { label: string; border: string; glow: string; text: string }
> = {
  emerald: {
    label: 'Friendly Boost',
    border: 'border-[#6AFFA2]/35',
    glow: 'bg-[radial-gradient(circle_at_50%_48%,rgba(106,255,162,0.14),#0D0F14_74%)]',
    text: 'text-[#6AFFA2]',
  },
  amber: {
    label: 'Tactical Modifier',
    border: 'border-[#FF9645]/35',
    glow: 'bg-[radial-gradient(circle_at_50%_48%,rgba(255,150,69,0.14),#0D0F14_74%)]',
    text: 'text-[#FFC47E]',
  },
  crimson: {
    label: 'Hazard · Avoid',
    border: 'border-[#FF5B5B]/40',
    glow: 'bg-[radial-gradient(circle_at_50%_48%,rgba(255,91,91,0.16),#0D0F14_74%)]',
    text: 'text-[#FF7B7B]',
  },
};

export const AirRaidPage: React.FC<AirRaidPageProps> = ({ subView, onNavigate }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [checkedObjectives, setCheckedObjectives] = useState<string[]>([]);
  const [mechanicGroup, setMechanicGroup] = useState<MechanicGroup>('all');
  const [selectedMechanicId, setSelectedMechanicId] = useState<string>(HIGHWAY_MECHANICS[0].id);

  const download = getSmartDownloadInfo();
  const activeStep = GETTING_STARTED_STEPS[stepIdx];

  const filteredMechanics =
    mechanicGroup === 'all'
      ? HIGHWAY_MECHANICS
      : HIGHWAY_MECHANICS.filter((item) => item.group === mechanicGroup);

  const activeMechanic =
    filteredMechanics.find((item) => item.id === selectedMechanicId) || filteredMechanics[0];
  const activeMechanicIndex = filteredMechanics.findIndex(
    (item) => item.id === activeMechanic.id
  );
  const activeTone = TONE_STYLES[activeMechanic.tone];

  const toggleObjective = (id: string) => {
    setCheckedObjectives((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleGroupChange = (group: MechanicGroup) => {
    setMechanicGroup(group);
    const nextList =
      group === 'all'
        ? HIGHWAY_MECHANICS
        : HIGHWAY_MECHANICS.filter((item) => item.group === group);
    if (nextList.length) {
      setSelectedMechanicId(nextList[0].id);
    }
  };

  const stepMechanic = (delta: number) => {
    const nextIndex =
      (activeMechanicIndex + delta + filteredMechanics.length) % filteredMechanics.length;
    setSelectedMechanicId(filteredMechanics[nextIndex].id);
  };

  return (
    <div className="space-y-14 sm:space-y-16">
      {/* Clean Sub-Page Switcher */}
      <div className="pt-6 sm:pt-8">
        <div
          role="tablist"
          aria-label="Air Raid guide sections"
          className="inline-flex w-full sm:w-auto border border-white/15 bg-[#12141B] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'getting-started'}
            onClick={() => onNavigate('air-raid')}
            className={`flex-1 sm:flex-none min-h-[44px] px-5 py-2 font-label text-sm font-bold tracking-[0.12em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'getting-started'
                ? 'won-amber-btn'
                : 'text-[#C4CBD6] hover:text-white'
            }`}
          >
            Getting Started
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'mechanics'}
            onClick={() => onNavigate('air-raid-mechanics')}
            className={`flex-1 sm:flex-none min-h-[44px] px-5 py-2 font-label text-sm font-bold tracking-[0.12em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'mechanics'
                ? 'won-amber-btn'
                : 'text-[#C4CBD6] hover:text-white'
            }`}
          >
            Gameplay &amp; Mechanics
          </button>
        </div>
      </div>

      {subView === 'getting-started' ? (
        <div className="space-y-16">
          {/* Welcome & Quick Intel */}
          <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
                Air Raid Field Manual · New Commander Briefing
              </p>
              <h1 className="won-heading-gradient mt-2.5 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.12]">
                Getting Started
              </h1>
              <p className="mt-3 font-label text-xl sm:text-2xl font-bold text-[#FFC47E]">
                Welcome, Commander. Your mission begins here.
              </p>
              <p className="mt-4 max-w-[64ch] text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
                Air Raid is a combat-focused mode built directly inside War of Nova where you command your fleet, engage enemy waves along your Homeworld highway, and advance through escalating chapters.
              </p>
              <p className="mt-3 max-w-[64ch] text-sm sm:text-base leading-relaxed text-[#A5A6AC]">
                Whether you are an experienced 4X strategist or deploying for the first time, this guide walks you through everything you need before your first mission.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3.5">
                <a
                  href={download.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="won-amber-btn won-chamfer-sm inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 font-label text-base font-bold tracking-[0.12em] uppercase"
                >
                  <span>{download.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('air-raid-mechanics')}
                  className="won-chamfer-sm inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/20 bg-white/[0.04] px-6 py-3 font-label text-base font-bold tracking-[0.12em] text-white uppercase transition-colors hover:border-[#FF9645] cursor-pointer"
                >
                  <span>Jump to Highway Gates</span>
                  <ArrowRight className="h-4 w-4 text-[#FF9645]" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="won-chamfer h-full border border-[#FF9645]/30 bg-gradient-to-b from-[#1C1E28] to-[#12141B] p-6">
                <p className="border-b border-white/10 pb-3 font-label text-xs font-bold tracking-[0.18em] text-[#6AFFA2] uppercase">
                  Before You Deploy · Quick Intel
                </p>
                <div className="mt-4 divide-y divide-white/10">
                  {QUICK_INTEL_ITEMS.map((item) => (
                    <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="font-label text-xs font-bold tracking-[0.16em] text-[#FF9645] uppercase">
                        {item.label}
                      </p>
                      <p className="mt-1 text-[15px] leading-relaxed text-[#E8ECF2]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-emerald opacity-55" />

          {/* Interactive 4-Step First Mission Walkthrough */}
          <section>
            <div className="max-w-2xl">
              <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#6AFFA2] uppercase">
                First Deployment Protocol
              </p>
              <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                How to Launch Your First Mission
              </h2>
              <p className="mt-2 text-base text-[#A5A6AC]">
                Select any step below to walk through your first Air Raid mission from Command Center to highway combat.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {GETTING_STARTED_STEPS.map((step, idx) => {
                const active = idx === stepIdx;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setStepIdx(idx)}
                    className={`min-h-[60px] border p-3.5 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#FF9645] bg-[#FF9645]/15 text-white'
                        : 'border-white/12 bg-[#14161E] text-[#C4CBD6] hover:border-[#FF9645]/60 hover:text-white'
                    }`}
                  >
                    <span className="block font-mono text-xs font-semibold text-[#FF9645] tabular-nums">
                      STEP {step.number}
                    </span>
                    <span className="mt-0.5 block font-label text-sm sm:text-base font-bold tracking-wide uppercase">
                      {step.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="won-chamfer mt-5 grid grid-cols-1 items-center gap-7 border border-white/12 bg-[#14161E] p-6 sm:p-8 lg:grid-cols-12">
              <div className="flex h-56 sm:h-64 items-center justify-center border border-[#FF9645]/25 bg-[radial-gradient(circle_at_50%_48%,rgba(255,150,69,0.14),#0D0F14_74%)] p-5 lg:col-span-5">
                <SafeImage
                  key={activeStep.number}
                  src={activeStep.image}
                  alt={activeStep.alt}
                  className="max-h-full max-w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]"
                />
              </div>

              <div className="lg:col-span-7">
                <p className="font-label text-xs sm:text-sm font-bold tracking-[0.18em] text-[#6AFFA2] uppercase">
                  Step {activeStep.number} · {activeStep.shortTitle}
                </p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white uppercase leading-snug">
                  {activeStep.title}
                </h3>
                <p className="mt-3 text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
                  {activeStep.description}
                </p>

                <div className="mt-5 border border-[#6AFFA2]/30 bg-[#6AFFA2]/[0.07] p-4 text-[15px] leading-relaxed text-[#E2F8EB]">
                  <span className="mr-2 font-label text-xs font-bold tracking-[0.16em] text-[#6AFFA2] uppercase">
                    Commander Tip:
                  </span>
                  {activeStep.tip}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="font-mono text-sm font-semibold text-[#FF9645] tabular-nums">
                    {String(stepIdx + 1).padStart(2, '0')} / {String(GETTING_STARTED_STEPS.length).padStart(2, '0')}
                  </span>
                  <div className="flex w-full sm:w-auto gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setStepIdx(
                          (prev) => (prev - 1 + GETTING_STARTED_STEPS.length) % GETTING_STARTED_STEPS.length
                        )
                      }
                      className="flex-1 sm:flex-none inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-white/20 bg-white/[0.04] px-4 py-2 font-label text-sm font-bold tracking-[0.12em] text-white uppercase hover:border-[#FF9645] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setStepIdx((prev) => (prev + 1) % GETTING_STARTED_STEPS.length)
                      }
                      className="flex-1 sm:flex-none inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-white/20 bg-white/[0.04] px-4 py-2 font-label text-sm font-bold tracking-[0.12em] text-white uppercase hover:border-[#FF9645] cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-amber opacity-55" />

          {/* Interactive Know Your Mission Checklist */}
          <section>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
                  Operational Briefing
                </p>
                <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                  Know Your Mission
                </h2>
                <p className="mt-2 text-base text-[#A5A6AC]">
                  Tap each core objective to mark it reviewed before entering combat.
                </p>
              </div>
              <p className="font-mono text-sm font-semibold text-[#6AFFA2] tabular-nums">
                {checkedObjectives.length === MISSION_OBJECTIVES.length
                  ? 'All 4 Objectives Reviewed'
                  : `${checkedObjectives.length} / ${MISSION_OBJECTIVES.length} Reviewed`}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {MISSION_OBJECTIVES.map((obj) => {
                const isChecked = checkedObjectives.includes(obj.id);
                return (
                  <button
                    key={obj.id}
                    type="button"
                    aria-pressed={isChecked}
                    onClick={() => toggleObjective(obj.id)}
                    className={`border p-5 text-left transition-colors cursor-pointer ${
                      isChecked
                        ? 'border-[#6AFFA2] bg-[#6AFFA2]/[0.08]'
                        : 'border-white/12 bg-[#14161E] hover:border-[#FF9645]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-label text-xs font-bold tracking-[0.18em] uppercase ${
                          isChecked ? 'text-[#6AFFA2]' : 'text-[#FF9645]'
                        }`}
                      >
                        {obj.code}
                      </span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center border text-xs ${
                          isChecked
                            ? 'border-[#6AFFA2] bg-[#6AFFA2] text-[#0B0C10]'
                            : 'border-white/25 bg-[#0B0C10] text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="h-4 w-4 stroke-[3]" />
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold text-white leading-snug">
                      {obj.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#C4CBD6]">
                      {obj.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Where to Go Next */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                kicker: 'Next Guide',
                title: 'Gameplay & Mechanics',
                desc: 'Inspect all 10 Troop Gates, Choice Gates, Damage Gates, and Breakable Highway Items.',
                route: 'air-raid-mechanics' as WikiRoute,
              },
              {
                kicker: 'Fleet Roster',
                title: 'Ships & Upgrades',
                desc: 'Compare Assault, Command, and Multirole ships and see how Ship Mastery works.',
                route: 'ships' as WikiRoute,
              },
              {
                kicker: 'Quick Answers',
                title: 'Frequently Asked Questions',
                desc: 'Check carryover rules, Officers, 104 launch levels, and Homeworld progression.',
                route: 'faq' as WikiRoute,
              },
            ].map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => onNavigate(card.route)}
                className="won-chamfer-sm group flex flex-col justify-between border border-white/12 bg-[#14161E] p-6 text-left transition-all hover:border-[#FF9645] cursor-pointer"
              >
                <div>
                  <p className="font-label text-xs font-bold tracking-[0.18em] text-[#FF9645] uppercase">
                    {card.kicker}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#C4CBD6]">{card.desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 font-label text-sm font-bold tracking-[0.12em] text-[#6AFFA2] uppercase">
                  <span>Open Section</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </section>
        </div>
      ) : (
        /* GAMEPLAY & MECHANICS SUB-VIEW */
        <div className="space-y-16">
          {/* Battlefield Overview & 4 Deployment Stages */}
          <section>
            <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#FF9645] uppercase">
              Air Raid · Gameplay &amp; Mechanics
            </p>
            <h1 className="won-heading-gradient mt-2.5 font-display text-3xl sm:text-5xl font-extrabold uppercase leading-[1.12]">
              Know the Battlefield
            </h1>
            <p className="mt-3 font-label text-xl sm:text-2xl font-bold text-[#FFC47E]">
              Every mission is a test of your fleet.
            </p>
            <p className="mt-4 max-w-[68ch] text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
              Air Raid missions take place along a highway surrounding the outskirts of your Homeworld city. Each chapter escalates enemy strike craft volume and introduces tougher bosses.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {DEPLOYMENT_STAGES.map((stage) => (
                <div
                  key={stage.stage}
                  className="won-chamfer-sm border border-white/12 bg-[#14161E] p-6"
                >
                  <p className="font-label text-xs font-bold tracking-[0.18em] text-[#FF9645] uppercase">
                    {stage.stage} · {stage.context}
                  </p>
                  <h2 className="mt-2 font-display text-lg font-bold text-white uppercase">
                    {stage.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#C4CBD6]">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="h-[1px] border-0 won-beam-emerald opacity-55" />

          {/* Interactive Highway Gates & Breakable Items Guide (All 10 LaneRunner PNGs) */}
          <section>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-label text-xs sm:text-sm font-bold tracking-[0.2em] text-[#6AFFA2] uppercase">
                  Highway Field Guide · 10 Tactical Objects
                </p>
                <h2 className="won-heading-gradient mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase">
                  Gates, Hazards &amp; Breakable Items
                </h2>
                <p className="mt-2 max-w-[62ch] text-base text-[#A5A6AC]">
                  Filter by category or tap any object below to inspect its visual appearance, hitbox, and tactical effect.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'all', label: 'All (10)' },
                    { id: 'troop', label: 'Troop Gates (4)' },
                    { id: 'choice', label: 'Choice & Damage (4)' },
                    { id: 'items', label: 'Breakable Items (2)' },
                  ] as const
                ).map((tab) => {
                  const active = mechanicGroup === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleGroupChange(tab.id)}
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

            {/* Featured Active Mechanic Inspector */}
            <div className="won-chamfer mt-7 grid grid-cols-1 items-center gap-7 border border-white/15 bg-[#14161E] p-6 sm:p-8 lg:grid-cols-12">
              <div
                className={`flex h-60 sm:h-72 items-center justify-center border p-6 lg:col-span-5 ${activeTone.border} ${activeTone.glow}`}
              >
                <SafeImage
                  key={activeMechanic.id}
                  src={activeMechanic.image}
                  alt={activeMechanic.title}
                  className="max-h-full max-w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.68)]"
                />
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 font-label text-xs sm:text-sm font-bold tracking-[0.18em] uppercase">
                  <span className={activeTone.text}>{activeMechanic.categoryLabel}</span>
                  <span className="text-white/30" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#A5A6AC]">{activeTone.label}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white uppercase leading-tight">
                  {activeMechanic.title}
                </h3>

                <p className="mt-3.5 text-base sm:text-[17px] leading-relaxed text-[#D2D8E2]">
                  {activeMechanic.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                  <div>
                    <p className="font-label text-xs font-bold tracking-[0.16em] text-[#A5A6AC] uppercase">
                      {activeMechanic.stat1Label}
                    </p>
                    <p className="mt-1 text-base font-bold text-white tabular-nums">
                      {activeMechanic.stat1Value}
                    </p>
                  </div>
                  <div>
                    <p className="font-label text-xs font-bold tracking-[0.16em] text-[#A5A6AC] uppercase">
                      {activeMechanic.stat2Label}
                    </p>
                    <p className="mt-1 text-base font-bold text-white">
                      {activeMechanic.stat2Value}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="font-mono text-sm font-semibold text-[#FF9645] tabular-nums">
                    {String(activeMechanicIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredMechanics.length).padStart(2, '0')}
                  </span>

                  <div className="flex w-full sm:w-auto gap-2.5">
                    <button
                      type="button"
                      onClick={() => stepMechanic(-1)}
                      className="flex-1 sm:flex-none inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-white/20 bg-white/[0.04] px-4 py-2 font-label text-sm font-bold tracking-[0.12em] text-white uppercase hover:border-[#FF9645] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepMechanic(1)}
                      className="flex-1 sm:flex-none inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-white/20 bg-white/[0.04] px-4 py-2 font-label text-sm font-bold tracking-[0.12em] text-white uppercase hover:border-[#FF9645] cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick-Tap Thumbnail Strip for Mobile & Desktop */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {filteredMechanics.map((item) => {
                const isSelected = item.id === activeMechanic.id;
                const itemTone = TONE_STYLES[item.tone];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedMechanicId(item.id)}
                    className={`flex flex-col items-center border p-3.5 text-center transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#FF9645] bg-[#FF9645]/12'
                        : 'border-white/10 bg-[#12141B] hover:border-white/30'
                    }`}
                  >
                    <div className="flex h-16 w-full items-center justify-center">
                      <SafeImage
                        src={item.image}
                        alt={item.shortLabel}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <span className="mt-2.5 font-label text-sm font-bold text-white leading-tight">
                      {item.shortLabel}
                    </span>
                    <span className={`mt-0.5 text-xs ${itemTone.text}`}>
                      {itemTone.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
