export type WikiRoute =
  | 'home'
  | 'universe'
  | 'universe-economy'
  | 'universe-combat'
  | 'air-raid'
  | 'air-raid-mechanics'
  | 'ships'
  | 'ships-strikecraft'
  | 'ships-officers'
  | 'faq';

export const WON_LINKS = {
  website: 'https://warofnova.com/',
  iosStore: 'https://apps.apple.com/us/app/war-of-nova-strategy-mmo/id6639611514',
  androidStore: 'https://play.google.com/store/apps/details?id=com.revolvinggames.stn',
  youtubeChannel: 'https://www.youtube.com/@revolvinggames',
  trailerEmbed: 'https://www.youtube.com/embed/GNmR7tF9v-c',
  ghMain: 'https://raw.githubusercontent.com/shae-rg/airraid-wiki-assets/main',
  ghMainShips: 'https://raw.githubusercontent.com/shae-rg/airraid-wiki-assets/main/ships',
  // Commit e7869b8 preserves the intact HD PNGs for the 8 ship files truncated during web rename on main
  ghUploadCommit:
    'https://raw.githubusercontent.com/shae-rg/airraid-wiki-assets/e7869b88edfa675455d169b7272b21e28975c1ca',
};

export interface SmartDownloadInfo {
  href: string;
  label: string;
  shortLabel: string;
  platform: 'ios' | 'android' | 'desktop';
}

export function getSmartDownloadInfo(): SmartDownloadInfo {
  if (typeof navigator === 'undefined') {
    return {
      href: WON_LINKS.website,
      label: 'Download War of Nova',
      shortLabel: 'Download',
      platform: 'desktop',
    };
  }

  const ua = navigator.userAgent || navigator.vendor || '';
  const isAndroid = /android/i.test(ua);
  const isIOS =
    (/iPad|iPhone|iPod/.test(ua) && !('MSStream' in window)) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  if (isAndroid) {
    return {
      href: WON_LINKS.androidStore,
      label: 'Download on Google Play',
      shortLabel: 'Google Play',
      platform: 'android',
    };
  }

  if (isIOS) {
    return {
      href: WON_LINKS.iosStore,
      label: 'Download on App Store',
      shortLabel: 'App Store',
      platform: 'ios',
    };
  }

  return {
    href: WON_LINKS.website,
    label: 'Download War of Nova',
    shortLabel: 'Play Now',
    platform: 'desktop',
  };
}

/* ============================================================================
 * HOME PAGE DIRECTORY & SPOTLIGHT
 * ==========================================================================*/
export interface FeaturedShipItem {
  id: string;
  name: string;
  rarity: string;
  role: string;
  image: string;
}

export const HOME_SPOTLIGHT_SHIPS: FeaturedShipItem[] = [
  {
    id: 'ship-leviathan',
    name: 'Leviathan',
    rarity: 'Legendary',
    role: 'Command Flagship',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f07_r05_command01.png`,
  },
  {
    id: 'ship-dread',
    name: 'Dread',
    rarity: 'Rare',
    role: 'Assault Destroyer',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f05_r03_assault01.png`,
  },
  {
    id: 'ship-omnus',
    name: 'Omnus',
    rarity: 'Rare',
    role: 'AI Strike Carrier',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f08_r03_command01.png`,
  },
  {
    id: 'ship-moonveil',
    name: 'Moonveil',
    rarity: 'Rare',
    role: 'Multirole Cruiser',
    image: `${WON_LINKS.ghMainShips}/moonveil.png`,
  },
];

export interface HomeDirectoryCard {
  id: string;
  code: string;
  title: string;
  categoryLabel: string;
  group: 'won' | 'airraid' | 'shared';
  summary: string;
  route: WikiRoute;
  ctaLabel: string;
  upcoming?: boolean;
}

export const HOME_DIRECTORY_CARDS: HomeDirectoryCard[] = [
  {
    id: 'dir-universe',
    code: '01',
    title: 'War of Nova: Lore & 8 Factions',
    categoryLabel: '4X Universe',
    group: 'won',
    summary:
      'Explore the ancient artifact story, all eight playable factions, the four 4X strategy pillars, and seasonal guild warfare.',
    route: 'universe',
    ctaLabel: 'Explore Universe',
  },
  {
    id: 'dir-economy',
    code: '02',
    title: 'Base, Resources & Tech Tree',
    categoryLabel: '4X Mechanics',
    group: 'won',
    summary:
      'Master station Infrastructure, Water/Minerals/Gas/Titanium & Helion, Hex Tile Influence, and the four-tier Operations Tech Tree.',
    route: 'universe-economy',
    ctaLabel: 'Open Economy Guide',
  },
  {
    id: 'dir-4x-combat',
    code: '03',
    title: '4X Combat, Galaxy Map & Seasons',
    categoryLabel: '4X Warfare',
    group: 'won',
    summary:
      'Learn BattleGroup combat, all 15 Combat Key Phrases, Outposts & Guild Bastions, Fuel/Recall rules, and Seasonal Reset carryover.',
    route: 'universe-combat',
    ctaLabel: 'Open Warfare Guide',
  },
  {
    id: 'dir-getting-started',
    code: '04',
    title: 'Air Raid: Getting Started & Gates',
    categoryLabel: 'Air Raid Mode',
    group: 'airraid',
    summary:
      'Launch your first five-ship Air Raid mission from your Command Center and master all 10 highway Troop, Choice, and Damage Gates.',
    route: 'air-raid',
    ctaLabel: 'Open Air Raid Guide',
  },
  {
    id: 'dir-ships',
    code: '05',
    title: 'Ships, Strike Craft & Officers',
    categoryLabel: 'Shared Fleet Systems',
    group: 'shared',
    summary:
      'Browse 12+ warships, five Ship Roles, Light/Medium/Heavy Strike Craft CP costs, and Officer Enhance & Augment tables.',
    route: 'ships',
    ctaLabel: 'Browse Fleet Hub',
  },
  {
    id: 'dir-faq',
    code: '06',
    title: 'Frequently Asked Questions',
    categoryLabel: 'Shared · 26 Answers',
    group: 'shared',
    summary:
      'Quick answers covering both War of Nova 4X (Fuel, Outposts, Tile Cap, Challenges) and Air Raid carryover, seasons, and rewards.',
    route: 'faq',
    ctaLabel: 'Read FAQ',
  },
];

/* ============================================================================
 * WAR OF NOVA UNIVERSE (4X PILLARS, 8 FACTIONS, CONNECTED ECOSYSTEM)
 * ==========================================================================*/
export interface StrategyPillar {
  number: string;
  title: string;
  description: string;
}

export const FOUR_X_PILLARS: StrategyPillar[] = [
  {
    number: '01',
    title: 'Explore',
    description:
      'Uncover vast star systems, charting uncharted planets, rare resource zones, and hidden cosmic threats.',
  },
  {
    number: '02',
    title: 'Expand',
    description:
      'Establish orbital stations, fortify your Homeworld and frontier outposts, and claim strategic territories.',
  },
  {
    number: '03',
    title: 'Exploit',
    description:
      'Secure and manage high-yield resource plots to build a resilient economy that sustains your war effort.',
  },
  {
    number: '04',
    title: 'Exterminate',
    description:
      'Amass decisive fleets, coordinate with your Guild, and outmaneuver rival factions across dynamic seasonal PvP.',
  },
];

export interface FactionEntry {
  id: string;
  name: string;
  shortName: string;
  archetype: string;
  governance: string;
  playstyle: string;
  description: string;
}

export const WAR_OF_NOVA_FACTIONS: FactionEntry[] = [
  {
    id: 'vanguard',
    name: 'The Vanguard',
    shortName: 'Vanguard',
    archetype: 'Noble Monarchy',
    governance: 'Galaxy-Spanning Monarchy',
    playstyle: 'Disciplined Frontline & Honor-Bound Warfare',
    description:
      'A symbol of strength and nobility deeply rooted in centuries-old traditions. Governed by a galaxy-spanning monarchy, the Vanguard merge ancient values with advanced warfare techniques, making them a formidable force on the battlefield.',
  },
  {
    id: 'eldarin',
    name: 'The Eldarin',
    shortName: 'Eldarin',
    archetype: 'Ancient Guardians',
    governance: 'Council of Logic & Wisdom',
    playstyle: 'Advanced Tech & Strategic Precision',
    description:
      "Guided by logic and wisdom, the Eldarin are one of the galaxy's oldest and most advanced civilizations. They pride themselves on guarding the galaxy's secrets, embodying intellectual and cultural excellence.",
  },
  {
    id: 'tyrannis',
    name: 'Tyrannis',
    shortName: 'Tyrannis',
    archetype: 'Imperial Conquerors',
    governance: 'Authoritarian Regime',
    playstyle: 'Ruthless Expansion & Opportunistic Strikes',
    description:
      'Characterized by relentless ambition and a doctrine of cultural supremacy. Governed by an authoritarian regime, their devout populace operates in secrecy—using ruthless opportunism and strict discipline to conquer.',
  },
  {
    id: 'ograx',
    name: 'The Ograx',
    shortName: 'Ograx',
    archetype: 'Nomadic Raiders',
    governance: 'Tribal Warbands',
    playstyle: 'Aggressive Raiding & Raw Firepower',
    description:
      'Fierce warriors navigating the galaxy with a ruthless and fearless attitude. Embracing a tribal, nomadic lifestyle, the Ograx raid unprotected territories without hesitation using crude but highly effective technology.',
  },
  {
    id: 'terra',
    name: 'Terra',
    shortName: 'Terra',
    archetype: 'Galactic Explorers',
    governance: 'Cooperative Frontier Coalition',
    playstyle: 'Adaptability, Speed & Rapid Expansion',
    description:
      'Driven by curiosity and ambition, Terra has risen quickly through adaptability and cooperation. United by a desire to explore the cosmos, they embody youthful potential while navigating internal political strife.',
  },
  {
    id: 'stonar',
    name: 'The Stonar',
    shortName: 'Stonar',
    archetype: 'Industrial Craftsmen',
    governance: 'Guild Syndicate of Innovators',
    playstyle: 'Economic Power & Heavy Durable Fleets',
    description:
      'Known for resilience and technical prowess, the Stonar excel as craftsmen and innovators. Their pursuit of wealth fuels both economic dominance and a durable military—including converted artillery warships such as Emberhelm.',
  },
  {
    id: 'omega',
    name: 'The Omega',
    shortName: 'Omega',
    archetype: 'Unified Collective',
    governance: 'Hierarchical Synthetic Mind',
    playstyle: 'Relentless Optimization & Rapid Expansion',
    description:
      'Driven by survival and self-determination, the Omega operate as a unified hierarchical mind. Prioritizing pure effectiveness, their technology relentlessly pursues optimization as they push for dominion over the stars.',
  },
  {
    id: 'arkos',
    name: 'Arkos',
    shortName: 'Arkos',
    archetype: 'Mystical Sect',
    governance: 'Esoteric Conclave',
    playstyle: 'Forbidden Knowledge & Ethereal Power',
    description:
      "A rebellious offshoot of their former allies, the Eldarin. Cloaked in mystery, this mystical sect seeks forbidden knowledge—exploring the universe's esoteric depths to harness the ethereal forces woven into the cosmic fabric.",
  },
];

export const CONNECTED_ECOSYSTEM_CARDS = [
  {
    kicker: 'Alliance Play',
    title: 'Guilds & Tactical Chat',
    description:
      'Join or create a Guild to share resources, fortify borders, and coordinate strikes across Galaxy, Faction, Guild, and Private chat—complete with shared coordinates, combat reports, and scout intel.',
    highlight: 'Coordinate · Defend · Conquer',
  },
  {
    kicker: 'Permanent Progress',
    title: 'Ships, Mastery & Officers',
    description:
      'Your War of Nova ship roster, Ship Mastery levels, and Officers carry across seasons and deploy directly into Air Raid. Rewards earned in Air Raid (Gold, Mastery, Officers) flow right back into 4X play.',
    highlight: 'Retained Across Seasons',
  },
  {
    kicker: 'Homeworld & Air Raid',
    title: 'Two Modes, One Command Center',
    description:
      'Upgrading Homeworld buildings boosts ship HP and initiative while unlocking deeper Air Raid chapters—making Air Raid a fast-action proving ground built directly into War of Nova.',
    highlight: 'Unified Account Progression',
  },
];

/* ============================================================================
 * AIR RAID: GETTING STARTED & GAMEPLAY MECHANICS
 * ==========================================================================*/
export interface QuickIntelItem {
  label: string;
  detail: string;
}

export const QUICK_INTEL_ITEMS: QuickIntelItem[] = [
  {
    label: 'Built Into War of Nova',
    detail: 'No separate app required — open Air Raid directly inside War of Nova.',
  },
  {
    label: 'Existing Account & Roster',
    detail: 'Your current War of Nova profile, ships, and officers are ready immediately.',
  },
  {
    label: '5-Ship Squadron',
    detail: 'Deploy up to 5 ships manually or tap Auto Equip before each mission.',
  },
  {
    label: 'Zero Permanent Loss',
    detail: 'Destroyed ships are never permanently lost if you fail a mission.',
  },
];

export interface OnboardingStep {
  number: string;
  shortTitle: string;
  title: string;
  description: string;
  tip: string;
  image: string;
  alt: string;
}

export const GETTING_STARTED_STEPS: OnboardingStep[] = [
  {
    number: '01',
    shortTitle: 'Access Air Raid',
    title: 'Open Air Raid in Your Command Center',
    description:
      'Launch War of Nova with your existing account. Once inside your Command Center, select the Air Raid tab along the bottom navigation bar.',
    tip: 'No new profile is required—your War of Nova ships and officers carry straight in.',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f07_r05_command01.png`,
    alt: 'Leviathan Command Flagship',
  },
  {
    number: '02',
    shortTitle: 'Pick a Mission',
    title: 'Select an Available Chapter Mission',
    description:
      'Air Raid missions take place along the highway surrounding the outskirts of your Homeworld city. Select an unlocked mission and tap Play.',
    tip: 'Upgrading specific Homeworld buildings unlocks deeper chapters and boosts ship HP and initiative.',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f05_r03_assault01.png`,
    alt: 'Dread Assault Destroyer',
  },
  {
    number: '03',
    shortTitle: 'Prepare Fleet',
    title: 'Equip Up to 5 Ships',
    description:
      'Choose up to 5 ships from your roster or press Auto Equip for an instant formation. Watch for the Enemy Swarm notification before deploying.',
    tip: 'Assign your War of Nova officers to strengthen your fleet before entering combat.',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f08_r03_command01.png`,
    alt: 'Omnus AI Strike Carrier',
  },
  {
    number: '04',
    shortTitle: 'Launch & Steer',
    title: 'Reposition & Hit Tactical Gates',
    description:
      'Press Start to deploy. Your ships advance and fire automatically with semi-automatic targeting while you steer up, down, left, and right along the highway.',
    tip: 'Prioritize positive Troop Gates (+3, +5, x2) and steer wide around red Damage Gates.',
    image: `${WON_LINKS.ghMain}/LaneRunnerTroopGate_Plus3.png`,
    alt: 'Plus 3 Troop Multiplier Gate',
  },
];

export const MISSION_OBJECTIVES = [
  {
    id: 'obj-1',
    code: 'Objective 01',
    title: 'Deploy your ships into combat',
    detail:
      'Assemble a 5-ship squadron from your War of Nova hangar and enter the Homeworld highway.',
  },
  {
    id: 'obj-2',
    code: 'Objective 02',
    title: 'Defeat enemy forces to complete missions',
    detail:
      'Steer through positive Troop and Choice Gates and clear escalating enemy waves and bosses.',
  },
  {
    id: 'obj-3',
    code: 'Objective 03',
    title: 'Advance through increasingly difficult chapters',
    detail:
      'Upgrade Homeworld buildings and Ship Mastery to stay ahead as enemy strike craft scale up.',
  },
  {
    id: 'obj-4',
    code: 'Objective 04',
    title: 'Earn shared rewards as you progress',
    detail:
      'Collect Gold, Ship Mastery, and Officers that strengthen your roster across both Air Raid and 4X play.',
  },
];

export const DEPLOYMENT_STAGES = [
  {
    stage: 'Stage 01',
    context: 'Command Center',
    title: 'Accessing Air Raid',
    description:
      'Download and open the War of Nova app. Once inside your Command Center, select the Air Raid tab at the bottom to enter Air Raid missions.',
  },
  {
    stage: 'Stage 02',
    context: 'Chapter Route',
    title: 'Finding Your Missions',
    description:
      'Select an available mission along the Homeworld highway and press Play. Advancing deeper requires completing missions and upgrading specific Homeworld buildings.',
  },
  {
    stage: 'Stage 03',
    context: 'Fleet Loadout',
    title: 'Preparing Your Fleet',
    description:
      'Choose up to 5 ships from your roster or tap Auto Equip. Watch for the Enemy Swarm alert warning you of the incoming threat before deployment.',
  },
  {
    stage: 'Stage 04',
    context: 'Highway Combat',
    title: 'Entering Combat',
    description:
      'Press Start when ready. Your ships move and fire automatically with semi-automatic aiming, while you reposition up, down, left, and right along the highway.',
  },
];

export interface HighwayMechanicItem {
  id: string;
  group: 'troop' | 'choice' | 'items';
  shortLabel: string;
  categoryLabel: string;
  title: string;
  description: string;
  stat1Label: string;
  stat1Value: string;
  stat2Label: string;
  stat2Value: string;
  image: string;
  tone: 'emerald' | 'amber' | 'crimson';
}

export const HIGHWAY_MECHANICS: HighwayMechanicItem[] = [
  // Troop Gates (4 assets)
  {
    id: 'troop-plus3',
    group: 'troop',
    shortLabel: '+3 Troop Gate',
    categoryLabel: 'Reinforcement Gate',
    title: 'Troop Multiplier Gate (+3)',
    description:
      'Adds strike crafts to your active fleet when passed through, supporting your ships with automatic targeting along the highway.',
    stat1Label: 'Effect',
    stat1Value: 'Adds Strike Crafts',
    stat2Label: 'Targeting',
    stat2Value: 'Auto Aim',
    image: `${WON_LINKS.ghMain}/LaneRunnerTroopGate_Plus3.png`,
    tone: 'emerald',
  },
  {
    id: 'troop-wide5',
    group: 'troop',
    shortLabel: '+5 Wide Gate',
    categoryLabel: 'Wide Reinforcement Gate',
    title: 'Wide Troop Gate (+5)',
    description:
      'A wider highway gate that boosts your strike craft wing across a broader lane span, making it easier to grab while dodging enemy fire.',
    stat1Label: 'Lane Span',
    stat1Value: 'Wide Highway Gate',
    stat2Label: 'Effect',
    stat2Value: 'Boosts Strike Crafts',
    image: `${WON_LINKS.ghMain}/LaneRunnerWideTroopGate_Plus5.png`,
    tone: 'emerald',
  },
  {
    id: 'troop-x2',
    group: 'troop',
    shortLabel: 'x2 Multiplier',
    categoryLabel: 'Force Multiplier',
    title: 'Troop Multiplier Gate (x2)',
    description:
      'Multiplies your current strike crafts on pass-through with auto-aim targeting—most impactful after building up your strike craft wing first.',
    stat1Label: 'Effect',
    stat1Value: 'Multiplies Strike Crafts',
    stat2Label: 'Targeting',
    stat2Value: 'Auto Aim',
    image: `${WON_LINKS.ghMain}/LaneRunnerTroopGate_x2.png`,
    tone: 'emerald',
  },
  {
    id: 'troop-minus2',
    group: 'troop',
    shortLabel: '-2 Hazard Gate',
    categoryLabel: 'Highway Hazard · Avoid',
    title: 'Negative Troop Gate (-2)',
    description:
      'Destroys a set number of active strike crafts if your fleet passes through. Reposition left or right early to protect your squadron.',
    stat1Label: 'Hazard',
    stat1Value: 'Destroys Strike Crafts',
    stat2Label: 'Counterplay',
    stat2Value: 'Reposition Early',
    image: `${WON_LINKS.ghMain}/LaneRunnerTroopGate_Minus2.png`,
    tone: 'crimson',
  },
  // Choice & Damage Gates (4 assets)
  {
    id: 'gate-damage',
    group: 'choice',
    shortLabel: 'Damage Gate',
    categoryLabel: 'Highway Hazard · Obstacle',
    title: 'Damage Gate',
    description:
      'Damages ships passing through. Cannot be collected or broken—watch your lane alignment and maneuver around its 5.25 hitbox.',
    stat1Label: 'Hitbox',
    stat1Value: '5.25',
    stat2Label: 'Behavior',
    stat2Value: 'Not Collectible',
    image: `${WON_LINKS.ghMain}/LaneRunnerDamageGate.png`,
    tone: 'crimson',
  },
  {
    id: 'gate-choice2',
    group: 'choice',
    shortLabel: '2-Lane Choice',
    categoryLabel: 'Tactical Modifier Gate',
    title: 'Choice Gates (2 Options)',
    description:
      'Presents two side-by-side gates across the highway. Steer into the lane matching the modifier, boost, push effect, or weapon you need.',
    stat1Label: 'Lanes',
    stat1Value: '2 Options',
    stat2Label: 'Effects',
    stat2Value: 'Modifier / Boost / Push / Weapon',
    image: `${WON_LINKS.ghMain}/LaneRunnerModifierChoiceGate_2Choices.png`,
    tone: 'amber',
  },
  {
    id: 'gate-choice3',
    group: 'choice',
    shortLabel: '3-Lane Choice',
    categoryLabel: 'Multi-Lane Modifier Gate',
    title: 'Choice Gates (3 Options)',
    description:
      'Spans the highway with three simultaneous choices, letting you commit your fleet to the strongest modifier, boost, push, or weapon upgrade.',
    stat1Label: 'Lanes',
    stat1Value: '3 Options',
    stat2Label: 'Effects',
    stat2Value: 'Modifier / Boost / Push / Weapon',
    image: `${WON_LINKS.ghMain}/LaneRunnerModifierChoiceGate3_3Choices.png`,
    tone: 'amber',
  },
  {
    id: 'gate-skinny',
    group: 'choice',
    shortLabel: 'Compact Gate',
    categoryLabel: 'Precision Modifier Gate',
    title: 'Compact Choice Gate',
    description:
      'A narrower single-lane modifier gate along the highway. Line up carefully within its 3.5 hitbox to claim its push or modifier effect.',
    stat1Label: 'Hitbox',
    stat1Value: '3.5',
    stat2Label: 'Effects',
    stat2Value: 'Modifier / Push',
    image: `${WON_LINKS.ghMain}/LaneRunnerModifierChoiceGateSkinny.png`,
    tone: 'amber',
  },
  // Breakable Items (2 assets)
  {
    id: 'item-modifier',
    group: 'items',
    shortLabel: 'Modifier Crate',
    categoryLabel: 'Shoot to Break · Modifier',
    title: 'Modifier Damage Item',
    description:
      'Line up your fleet to shoot and break this target along the highway. Destroying it immediately applies its combat modifier to your ships.',
    stat1Label: 'Activation',
    stat1Value: 'Shoot to Break',
    stat2Label: 'Reward',
    stat2Value: 'Applies Modifier',
    image: `${WON_LINKS.ghMain}/LaneRunnerModifierDamageItem.png`,
    tone: 'amber',
  },
  {
    id: 'item-troop',
    group: 'items',
    shortLabel: 'Troop Crate',
    categoryLabel: 'Shoot to Break · Strike Craft',
    title: 'Troop Damage Item',
    description:
      'Shoot to break before passing—once destroyed, the hovering strike crafts above the platform join your active squadron immediately.',
    stat1Label: 'Activation',
    stat1Value: 'Shoot to Break',
    stat2Label: 'Reward',
    stat2Value: 'Adds Strike Crafts',
    image: `${WON_LINKS.ghMain}/LaneRunnerTroopDamageItem.png`,
    tone: 'emerald',
  },
];

/* ============================================================================
 * SHIPS & UPGRADES ROSTER
 * ==========================================================================*/
export interface ShipClassInfo {
  role: 'Assault' | 'Command' | 'Multirole';
  subtitle: string;
  description: string;
}

export const SHIP_CLASSES: ShipClassInfo[] = [
  {
    role: 'Assault',
    subtitle: 'Frontline Firepower',
    description:
      'High-output warships built for rapid salvos, heavy artillery bays, and clearing dense enemy waves fast.',
  },
  {
    role: 'Command',
    subtitle: 'Carrier & Fleet Leadership',
    description:
      'Flagships and strike carriers that anchor your formation with strike craft swarms and command presence.',
  },
  {
    role: 'Multirole',
    subtitle: 'Balanced & Adaptable',
    description:
      'Versatile cruisers blending hull durability, mobility, and dependable firepower across longer chapters.',
  },
];

export interface ShipRecord {
  id: string;
  name: string;
  rarity: 'Rare' | 'Epic' | 'Legendary' | 'Upcoming';
  role: 'Assault' | 'Command' | 'Multirole' | 'Classified';
  upgrade: string;
  description: string;
  image: string;
  isPlaceholderCopy?: boolean;
  isComingSoon?: boolean;
}

export const SHIPS_ROSTER: ShipRecord[] = [
  {
    id: 'ship-dread',
    name: 'Dread',
    rarity: 'Rare',
    role: 'Assault',
    upgrade: 'Ship Mastery',
    description:
      'A light class destroyer meant for rapid engagement and tactical superiority. Boasting a wide variety of firepower, the Dread does most of the heavy lifting in a battle.',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f05_r03_assault01.png`,
  },
  {
    id: 'ship-omnus',
    name: 'Omnus',
    rarity: 'Rare',
    role: 'Command',
    upgrade: 'Ship Mastery',
    description:
      'With efficiency in mind, the NOVA have created a whole fleet of what most people believe to be killing machines. They seem to serve no other purpose but decimation. The Omnus achieves this by launching swarms of strike crafts, all flown and operated by a single AI.',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f08_r03_command01.png`,
  },
  {
    id: 'ship-leviathan',
    name: 'Leviathan',
    rarity: 'Legendary',
    role: 'Command',
    upgrade: 'Ship Mastery',
    description:
      'Legendary command flagship built to anchor your five-ship squadron and elevate allied fleet presence. Full combat dossier will be updated as final ship stats are published.',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f07_r05_command01.png`,
    isPlaceholderCopy: true,
  },
  {
    id: 'ship-emberhelm',
    name: 'Emberhelm',
    rarity: 'Rare',
    role: 'Assault',
    upgrade: 'Ship Mastery',
    description:
      "A standard Stonar mining vessel that's been converted into a warship to include massive artillery bays. This ship deals with the majority of damage by itself.",
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f04_r03_assault01.png`,
  },
  {
    id: 'ship-overlord',
    name: 'Overlord',
    rarity: 'Epic',
    role: 'Multirole',
    upgrade: 'Ship Mastery',
    description:
      'Epic multirole warship engineered for flexible frontline and support duties across extended chapters. Full tactical dossier coming soon.',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f05_r04_multirole01.png`,
    isPlaceholderCopy: true,
  },
  {
    id: 'ship-cipher',
    name: 'Cipher',
    rarity: 'Rare',
    role: 'Assault',
    upgrade: 'Ship Mastery',
    description:
      'Rare assault hull designed for high-tempo offensive pressure against enemy swarms. Full tactical dossier coming soon.',
    image: `${WON_LINKS.ghMainShips}/cipher.png`,
    isPlaceholderCopy: true,
  },
  {
    id: 'ship-darkfang',
    name: 'Darkfang',
    rarity: 'Rare',
    role: 'Command',
    upgrade: 'Ship Mastery',
    description:
      'Rare command vessel focused on coordinated strike craft deployments and squadron support. Full tactical dossier coming soon.',
    image: `${WON_LINKS.ghMainShips}/darkfang.png`,
    isPlaceholderCopy: true,
  },
  {
    id: 'ship-hallowed',
    name: 'Hallowed',
    rarity: 'Epic',
    role: 'Command',
    upgrade: 'Ship Mastery',
    description:
      'Epic command cruiser built to reinforce fleet survivability and coordinated engagements. Full tactical dossier coming soon.',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f02_r04_command01.png`,
    isPlaceholderCopy: true,
  },
  {
    id: 'ship-moonveil',
    name: 'Moonveil',
    rarity: 'Rare',
    role: 'Multirole',
    upgrade: 'Ship Mastery',
    description:
      'Rare multirole cruiser pairing nimble lane handling with steady combat output. Full tactical dossier coming soon.',
    image: `${WON_LINKS.ghMainShips}/moonveil.png`,
    isPlaceholderCopy: true,
  },
  {
    id: 'ship-radiant',
    name: 'Radiant',
    rarity: 'Rare',
    role: 'Multirole',
    upgrade: 'Ship Mastery',
    description:
      'Rare multirole vessel offering balanced offense and hull resilience in sustained engagements. Full tactical dossier coming soon.',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f02_r03_multirole01.png`,
    isPlaceholderCopy: true,
  },
  {
    id: 'ship-resolute',
    name: 'Resolute',
    rarity: 'Rare',
    role: 'Multirole',
    upgrade: 'Ship Mastery',
    description:
      'Rare multirole ship prized for reliable frontline durability and adaptability across missions. Full tactical dossier coming soon.',
    image: `${WON_LINKS.ghMainShips}/resolute.png`,
    isPlaceholderCopy: true,
  },
  {
    id: 'ship-tempest',
    name: 'Tempest',
    rarity: 'Epic',
    role: 'Assault',
    upgrade: 'Ship Mastery',
    description:
      'Epic assault warship unleashing concentrated heavy salvos against armored bosses and enemy formations. Full tactical dossier coming soon.',
    image: `${WON_LINKS.ghUploadCommit}/hd~cs_f03_r04_assault01.png`,
    isPlaceholderCopy: true,
  },
  {
    id: 'ship-coming-soon',
    name: 'More Ships Coming Soon',
    rarity: 'Upcoming',
    role: 'Classified',
    upgrade: 'TBA',
    description:
      'Additional War of Nova warships are in development and will be added to the Fleet Database in upcoming updates.',
    image: '',
    isComingSoon: true,
  },
];

/* ============================================================================
 * FREQUENTLY ASKED QUESTIONS (26 VERIFIED ENTRIES: WAR OF NOVA 4X + AIR RAID)
 * ==========================================================================*/
export interface FaqCategory {
  id: 'general' | 'gameplay' | 'progression' | 'ships' | 'rewards';
  code: string;
  label: string;
  shortLabel: string;
}

export interface FaqItem {
  id: string;
  mode: 'war-of-nova' | 'air-raid';
  categoryId: FaqCategory['id'];
  question: string;
  answer: string;
  pendingConfirmation?: boolean;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  { id: 'general', code: '01', label: '01. General & Getting Started', shortLabel: 'General' },
  { id: 'gameplay', code: '02', label: '02. Gameplay, Map & Mechanics', shortLabel: 'Gameplay' },
  { id: 'progression', code: '03', label: '03. Progression & Content', shortLabel: 'Progression' },
  { id: 'ships', code: '04', label: '04. Ships, Strike Craft, Officers & Seasons', shortLabel: 'Fleet & Seasons' },
  { id: 'rewards', code: '05', label: '05. Rewards & Shared Integration', shortLabel: 'Rewards' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    mode: 'air-raid',
    categoryId: 'general',
    question: 'Do I need to download a separate app to play Air Raid?',
    answer:
      'No. Air Raid is part of War of Nova and can be accessed directly within the existing game.',
  },
  {
    id: 'faq-2',
    mode: 'air-raid',
    categoryId: 'general',
    question: 'Do I need a new profile, or can I use my existing War of Nova account?',
    answer:
      'Your existing War of Nova profile gives you access to all Air Raid content. No new profile is required.',
  },
  {
    id: 'faq-3',
    mode: 'air-raid',
    categoryId: 'general',
    question: 'Do I use the ships I already own in War of Nova?',
    answer:
      'Yes! You can deploy your existing War of Nova ship collection directly in Air Raid missions.',
  },
  {
    id: 'faq-4',
    mode: 'air-raid',
    categoryId: 'general',
    question: 'Can I use my officers in Air Raid?',
    answer: 'Of course! Your existing officers can be used in Air Raid missions.',
  },
  {
    id: 'faq-5',
    mode: 'air-raid',
    categoryId: 'gameplay',
    question: 'How difficult do Air Raid missions get?',
    answer:
      "Missions become progressively more challenging as you advance. Enemy strike craft numbers increase, and you'll encounter increasingly difficult bosses.",
  },
  {
    id: 'faq-6',
    mode: 'air-raid',
    categoryId: 'gameplay',
    question: 'What happens if I lose an Air Raid mission?',
    answer:
      "If you fail a mission, the game will prompt you to upgrade certain buildings in your Homeworld. These upgrades improve your ships' HP and initiative, helping you prepare for another attempt.",
  },
  {
    id: 'faq-7',
    mode: 'air-raid',
    categoryId: 'gameplay',
    question: 'Do I lose my ships if they are destroyed in Air Raid?',
    answer:
      'No. Your ships are not permanently lost if they are destroyed during an Air Raid mission.',
  },
  {
    id: 'faq-8',
    mode: 'air-raid',
    categoryId: 'gameplay',
    question: 'Can I replay an Air Raid mission?',
    answer:
      'Not currently. However, mission replayability may be introduced in a future update.',
  },
  {
    id: 'won-faq-outposts',
    mode: 'war-of-nova',
    categoryId: 'gameplay',
    question: 'What are Outposts for on the galaxy map?',
    answer:
      'Outposts let you send ships farther away from your Base Station. Building Outposts extends your movement range—shown on the map screen by segmented range circles.',
  },
  {
    id: 'won-faq-fuel',
    mode: 'war-of-nova',
    categoryId: 'gameplay',
    question: 'What is Fuel and how much does movement cost?',
    answer:
      'Fuel is required for ships to travel across the galaxy map, and each movement per ship consumes 20 Fuel. Fuel regenerates over time or can be restored immediately with items.',
  },
  {
    id: 'won-faq-tilecap',
    mode: 'war-of-nova',
    categoryId: 'gameplay',
    question: 'How do I increase my Tile Cap?',
    answer:
      'Your tile cap can be increased through Chapter missions and by unlocking "Astral Supremacy" inside the Core branch of the Operations Tech Tree.',
  },
  {
    id: 'won-faq-challenges',
    mode: 'war-of-nova',
    categoryId: 'gameplay',
    question: 'What are Challenges, and do I lose anything if I fail?',
    answer:
      'Challenges are individual tests of strength for a single ship with rewards on first-time completion. Nothing is lost if a challenge is failed.',
  },
  {
    id: 'faq-9',
    mode: 'air-raid',
    categoryId: 'progression',
    question: 'How many Air Raid levels are available at launch?',
    answer:
      'The target is to have 104 Air Raid levels available at launch, with plans to expand content quickly after release.',
  },
  {
    id: 'faq-10',
    mode: 'air-raid',
    categoryId: 'progression',
    question: 'How does Air Raid progression work?',
    answer: 'Details pending final confirmation with the development team.',
    pendingConfirmation: true,
  },
  {
    id: 'faq-11',
    mode: 'air-raid',
    categoryId: 'progression',
    question: 'Are there limits on how often I can play Air Raid?',
    answer:
      'Air Raid progression takes place through Homeworld chapters. Each chapter is designed to allow players to complete approximately 5–6 levels in a single session.',
  },
  {
    id: 'faq-12',
    mode: 'air-raid',
    categoryId: 'ships',
    question: 'How do I upgrade my ships?',
    answer: 'Ships are upgraded through the same Ship Mastery system used in War of Nova.',
  },
  {
    id: 'won-faq-mastery',
    mode: 'war-of-nova',
    categoryId: 'ships',
    question: 'What does Ship Mastery unlock?',
    answer:
      'Ship Mastery unlocks Tier 2 and Tier 3 abilities on the corresponding ship once its mastery requirement is met, and Mastery progress is retained across seasons.',
  },
  {
    id: 'won-faq-more-ships',
    mode: 'war-of-nova',
    categoryId: 'ships',
    question: 'How do I unlock more ships in War of Nova?',
    answer:
      "Unlock a ship's core through loot boxes, or complete specific milestones along the player journey to unlock additional ships.",
  },
  {
    id: 'won-faq-add-strikecraft',
    mode: 'war-of-nova',
    categoryId: 'ships',
    question: 'How do I assign Strike Craft to my ships?',
    answer:
      'Enter your Base Station, open Battle Groups, select your target ship, and drag and drop Strike Craft from your Hangar up to the ship’s Command Capacity.',
  },
  {
    id: 'won-faq-fab-strikecraft',
    mode: 'war-of-nova',
    categoryId: 'ships',
    question: 'How do I fabricate more Strike Craft?',
    answer:
      'Inside your Base Station, open Strike Craft and select Fabrication to queue the quantity you want to build. Upgrading your Fabrication Facility reduces build time and cost.',
  },
  {
    id: 'won-faq-officers',
    mode: 'war-of-nova',
    categoryId: 'ships',
    question: 'How do I obtain Officers?',
    answer:
      'Officers can be earned through loot boxes, free and paid daily claims, battle pass milestones, and Air Raid rewards.',
  },
  {
    id: 'faq-13',
    mode: 'air-raid',
    categoryId: 'ships',
    question: 'What carries over between seasons?',
    answer:
      'Gold, acquired Officers, unlocked Ships, and Ship Mastery carry over between seasons. Guilds, map data, Creds, seasonal resources, Strike Craft, structures, and tech-tree progress reset. Air Raid operates outside the regular seasonal reset.',
  },
  {
    id: 'faq-14',
    mode: 'air-raid',
    categoryId: 'rewards',
    question: 'What rewards can I earn in Air Raid?',
    answer: 'Air Raid rewards primarily include Gold, Ship Mastery, and Officers.',
  },
  {
    id: 'faq-15',
    mode: 'air-raid',
    categoryId: 'rewards',
    question: 'What rewards from War of Nova carry over to Air Raid?',
    answer:
      'All rewards are shared across both experiences, as Air Raid and the original War of Nova game operate within the same overall system.',
  },
  {
    id: 'faq-16',
    mode: 'air-raid',
    categoryId: 'rewards',
    question: 'How does Air Raid benefit the main 4X strategy game?',
    answer:
      'Air Raid is designed to introduce War of Nova to a wider audience while helping players gradually build their collection of ships and officers. These collections also support players as they progress into the deeper 4X strategy experience.',
  },
  {
    id: 'faq-17',
    mode: 'air-raid',
    categoryId: 'rewards',
    question: 'Will there be leaderboards or ranking rewards in Air Raid?',
    answer:
      'Leaderboards are not planned for the initial release. However, they are an important feature currently being discussed for the future.',
  },
];
