/* ============================================================================
 * WAR OF NOVA 4X CORE SYSTEMS DATA (Extracted from novainfo.revolvinggames.com)
 * Edit any values, nerfs, buffs, or UI tweaks directly in this file.
 * ==========================================================================*/

export interface BuildingEntry {
  name: string;
  category: 'Core' | 'Resource Processing' | 'Fleet & Logistics';
  description: string;
}

export const INFRASTRUCTURE_BUILDINGS: BuildingEntry[] = [
  {
    name: 'Command Center',
    category: 'Core',
    description: 'The heart of your base station, coordinating all operations and unlocking higher-tier station capabilities.',
  },
  {
    name: 'Water Processing',
    category: 'Resource Processing',
    description: 'Increases base Water production per hour for core station processes and upgrades.',
  },
  {
    name: 'Titanium Processing',
    category: 'Resource Processing',
    description: 'Increases base Titanium production per hour for advanced construction and high-tier units.',
  },
  {
    name: 'Mineral Processing',
    category: 'Resource Processing',
    description: 'Boosts hourly Mineral production used across construction, upgrades, and crafting.',
  },
  {
    name: 'Gas Processing',
    category: 'Resource Processing',
    description: 'Increases hourly Gas output required for advanced technologies and fleet fuel.',
  },
  {
    name: 'Hangar',
    category: 'Fleet & Logistics',
    description: 'Expands active hangar capacity so you can store and deploy larger numbers of Strike Craft.',
  },
  {
    name: 'Fabrication Facility',
    category: 'Fleet & Logistics',
    description: 'Produces new Strike Craft. Upgrading reduces fabrication build time and resource cost.',
  },
  {
    name: 'Repair Bay',
    category: 'Fleet & Logistics',
    description: 'Repairs damaged Strike Craft after battle for a fraction of their fabrication cost, or scraps units to free Hangar space.',
  },
  {
    name: 'Storage',
    category: 'Fleet & Logistics',
    description: 'Raises maximum storage capacity for Water, Titanium, Gas, and Minerals to prevent overflow losses.',
  },
];

export interface ResourceEntry {
  name: string;
  tier: 'Primary Resource' | 'Special Resource' | 'Currency';
  source: string;
  usage: string;
}

export const RESOURCES_AND_CURRENCIES: ResourceEntry[] = [
  {
    name: 'Water',
    tier: 'Primary Resource',
    source: 'Mined from ice crystals & Water tiles',
    usage: 'Fundamental resource required across station upgrades and everyday operations.',
  },
  {
    name: 'Minerals',
    tier: 'Primary Resource',
    source: 'Extracted from meteors & Mineral tiles',
    usage: 'Used for base construction, structural upgrades, and crafting.',
  },
  {
    name: 'Gas',
    tier: 'Primary Resource',
    source: 'Sourced from green crystals & Gas tiles',
    usage: 'Required for advanced technologies and sustaining fleet operations.',
  },
  {
    name: 'Titanium',
    tier: 'Primary Resource',
    source: 'Mined from metal meteors & Titanium tiles',
    usage: 'Versatile alloy used for advanced structures and high-end Strike Craft.',
  },
  {
    name: 'Helion',
    tier: 'Special Resource',
    source: 'Regenerates over time (1 point per 24/Max hours)',
    usage: 'Consumed to activate time-limited Active Operations in the Operations Tech Tree.',
  },
  {
    name: 'Reqs (Requisition Orders)',
    tier: 'Currency',
    source: 'Missions, progression & events',
    usage: 'Used primarily to purchase loot boxes for unlocking ship cores, officers, and rare rewards.',
  },
  {
    name: 'Creds',
    tier: 'Currency',
    source: 'Gameplay & everyday missions',
    usage: 'Standard soft currency used for everyday transactions and early-tier upgrades.',
  },
  {
    name: 'Gold',
    tier: 'Currency',
    source: 'Premium, Air Raid & seasonal rewards',
    usage: 'Hard currency retained across seasons for high-value purchases and skipping long timers.',
  },
];

export const TILE_MECHANICS = [
  {
    title: 'Four Resource Tile Types',
    detail:
      'The galaxy map is built from hexagonal tiles dedicated to Water, Gas, Titanium, or Minerals. Occupying a tile grants its hourly resource yield and Influence.',
  },
  {
    title: 'Influence Level Scaling',
    detail:
      'Level 1 tiles generate a small mix of all four resources plus 1 Influence/hour. Higher-level tiles specialize—for example, an Influence 90 Water Tile produces large Water yields and 90 Influence/hour.',
  },
  {
    title: 'Built-In Tile Defenses',
    detail:
      'Every tile is guarded by defenders scaled to its Influence Level. Neutral tiles are occupied immediately upon victory; enemy tiles require an occupation timer after clearing defenders.',
  },
  {
    title: 'Expanding Your Tile Cap',
    detail:
      'You can hold a limited number of tiles simultaneously. Increase your tile cap by completing Chapter missions or unlocking "Astral Supremacy" in the Core Operations Tech Tree.',
  },
];

export const TECH_TREE_SECTIONS = [
  { name: 'Core', unlockLevel: 'Level 1', focus: 'Foundational economy, tile cap ("Astral Supremacy"), and essential fleet bonuses.' },
  { name: 'Economy', unlockLevel: 'Level 10', focus: 'Resource production efficiency, stockpiling, and base growth boosts.' },
  { name: 'Expansion', unlockLevel: 'Level 30', focus: 'Territory control, scouting reach, and faster map mobility.' },
  { name: 'Dominance', unlockLevel: 'Level 50', focus: 'High-tier combat power, fleet operations, and late-season warfare.' },
];

export const TECH_TREE_OPERATIONS = [
  'Expedite',
  'Stockpile',
  'Mine',
  'Scout',
  'War Games',
  'Warp Speed',
  'Hyper Drive',
];

/* ============================================================================
 * 4X COMBAT, KEY PHRASES, GALAXY MAP & SEASONAL PROGRESSION
 * ==========================================================================*/
export const COMBAT_RULES = [
  {
    title: 'BattleGroup Deployment',
    detail:
      'Assign Strike Craft from your Hangar onto each Ship up to its Command Capacity. Before attacking, review your Battle Group Combat Rating and the Risk Reminder.',
  },
  {
    title: 'Victory, Defeat & 10-Round Draw',
    detail:
      'Victory captures the tile; Defeat retreats your ships to your Base Station or Outpost. If a fight is unresolved after 10 rounds, it ends in a Draw—re-engaging in 5 minutes while defenders fully recover after 15 minutes.',
  },
  {
    title: 'Guard Mode & Adjacent Defense',
    detail:
      'Stationing a ship in Guard mode protects not only its occupied tile, but also adjacent tiles controlled by your Guild or Faction—automatically intercepting incoming attacks.',
  },
  {
    title: 'Reinforcements, Reports & Repairs',
    detail:
      'Send extra Strike Craft to ships already on the map via Reinforce, review turn-by-turn Combat Reports in your inbox, and repair surviving damaged Strike Craft in the Repair Bay.',
  },
];

export interface CombatKeyPhrase {
  term: string;
  category: 'Damage' | 'Control' | 'Turn & Trigger' | 'Targeting';
  definition: string;
}

export const COMBAT_KEY_PHRASES: CombatKeyPhrase[] = [
  { term: 'Energy Damage', category: 'Damage', definition: 'Basic elemental damage that ignores standard Defense.' },
  { term: 'Radiation Damage', category: 'Damage', definition: 'Basic elemental damage that ignores standard Defense.' },
  { term: 'Thermal Damage', category: 'Damage', definition: 'Basic elemental damage that ignores standard Defense.' },
  { term: 'Stun', category: 'Control', definition: 'Prevents both the Ship and its Strike Craft from attacking or using abilities.' },
  { term: 'Silence', category: 'Control', definition: 'Prevents active abilities from triggering while standard attacks still fire.' },
  { term: 'Confusion', category: 'Control', definition: 'Causes an enemy unit to attack randomly—including its own allied Strike Craft.' },
  { term: 'First Strike', category: 'Turn & Trigger', definition: 'Guarantees the Ship or Strike Craft acts first during the combat round.' },
  { term: 'Counterattack', category: 'Turn & Trigger', definition: 'Immediately strikes back against the specific Strike Craft that attacked it.' },
  { term: 'Follow Up', category: 'Turn & Trigger', definition: 'Allows the Ship and its Strike Craft to execute a second attack.' },
  { term: 'Proc Chance', category: 'Turn & Trigger', definition: 'The percentage probability that a listed skill or status effect triggers.' },
  { term: 'Troop Initiative', category: 'Turn & Trigger', definition: 'Determines the Strike Craft turn speed within combat rounds.' },
  { term: 'Travel Speed', category: 'Turn & Trigger', definition: 'Determines BattleGroup movement speed across galaxy map tiles.' },
  { term: 'Unit / Allied Unit / Enemy Unit', category: 'Targeting', definition: '"Unit" refers to Strike Craft. Allied Units are every Strike Craft you own; Enemy Units are opposing Strike Craft.' },
  { term: 'Against 2 Enemy Targets', category: 'Targeting', definition: 'Triggers against 1, 2, or 3+ enemies, capping the maximum affected targets at 2.' },
];

export const MAP_AND_MOVEMENT_CARDS = [
  {
    kicker: 'Territory Control',
    title: 'Control Points & Crossing Points',
    detail:
      'Highly defended Control Points grant regional ownership and faction-wide bonuses—usually requiring coordinated faction attacks. Crossing Points act as bridges across impassable galactic terrain.',
  },
  {
    kicker: 'Operational Reach',
    title: 'Outposts & Guild Bastions',
    detail:
      'Build Outposts on captured tiles to extend movement range. Guild Officers can build shared Bastions in friendly or neutral territory (no adjacency limits), allowing each guild member to assign one BattleGroup.',
  },
  {
    kicker: 'Mobility & Fuel',
    title: 'Fuel, Recall & Summon',
    detail:
      'Each BattleGroup movement consumes 20 Fuel (regenerating over time or via items). Canceling a deployment within 3 minutes returns the ship and refunds 50% Fuel (unless in a Draw). Summon recalls stationary ships back to Base or an Outpost.',
  },
  {
    kicker: 'Navigation Tools',
    title: 'Map Search Tool & Saved Pins',
    detail:
      'Scan up to a 50-tile radius for specific Resources or Enemy Patrols with Influence filters and a persistent "Show Influence" overlay. Bookmark high-value coordinates using Saved Pins.',
  },
];

export const SEASONAL_PROGRESSION_INFO = {
  duration: '40–60 Days',
  transition: '1–2 Days Between Seasons',
  summary:
    'Each season runs in progressive server-wide Phases with shared and personal objectives. Completing a phase objective on time unlocks a Bonus Chest alongside base rewards; the server automatically advances when each timer expires.',
  retained: [
    'Gold (Hard Currency)',
    'Acquired Officers (and their Enhance / Augment levels)',
    'Unlocked Ships',
    'Ship Mastery Progression',
  ],
  reset: [
    'Guilds & Map Territory Data',
    'Seasonal Resources (Water, Minerals, Gas, Titanium)',
    'Creds & Seasonal Consumables',
    'Strike Craft & Base Structures',
    'Operations Tech Tree Progress',
  ],
};

/* ============================================================================
 * SHIP STATS, ROLES, STRIKE CRAFT & OFFICERS (SHIPS HUB)
 * ==========================================================================*/
export const FULL_SHIP_ROLES = [
  {
    role: 'Assault',
    subtitle: 'Frontline Firepower',
    description: 'Delivers high physical or elemental damage to melt enemy formations and bosses quickly.',
  },
  {
    role: 'Command',
    subtitle: 'Carrier & Fleet Leadership',
    description: 'Boosts BattleGroup effectiveness and anchors strike craft swarms across engagements.',
  },
  {
    role: 'Multirole',
    subtitle: 'Balanced & Adaptable',
    description: 'Versatile hulls capable of adapting to frontline pressure, sustained chapters, and varied matchups.',
  },
  {
    role: 'Intelligence',
    subtitle: 'Initiative & Recon',
    description: 'Gathers tactical advantages during combat—often boosting initiative or exposing enemy weaknesses.',
  },
  {
    role: 'Support',
    subtitle: 'Healing, Shields & Buffs',
    description: 'Sustains allied ships and Strike Craft through shields, repairs, and defensive enhancements.',
  },
];

export const SHIP_CORE_STATS = [
  { stat: 'Leadership', detail: 'Amplifies carried Strike Craft by increasing their damage dealt and reducing damage received.' },
  { stat: 'Power', detail: 'Governs the physical damage a ship inflicts during combat rounds.' },
  { stat: 'Elemental', detail: 'Governs elemental damage output (Energy, Radiation, Thermal), which ignores standard Defense.' },
  { stat: 'Initiative', detail: 'Sets combat turn order—higher Initiative acts earlier each round.' },
  { stat: 'Command Capacity', detail: 'Determines how many Command Points of Strike Craft a ship can carry into battle.' },
];

export const STRIKE_CRAFT_SIZES = [
  {
    tier: 'Light Units',
    commandPoints: '1 CP',
    role: 'Agile & High-Volume',
    description: 'Small, fast Strike Craft requiring only 1 Command Point each—ideal for quick strikes and overwhelming numbers.',
  },
  {
    tier: 'Medium Units',
    commandPoints: '2 CP',
    role: 'Balanced Core',
    description: 'Stronger hulls requiring 2 Command Points per unit, offering a reliable balance of speed, durability, and firepower.',
  },
  {
    tier: 'Heavy Units',
    commandPoints: '4 CP',
    role: 'Heavy Impact',
    description: 'The highest-impact Strike Craft in your arsenal, dealing heavy damage while occupying 4 Command Points each.',
  },
];

export const STRIKE_CRAFT_RANGES = [
  {
    range: 'Close Range',
    behavior:
      'Engages enemy Close-Range units first. Once all enemy Close-Range units are eliminated, they advance to attack Long-Range targets.',
  },
  {
    range: 'Long Range',
    behavior:
      'Deploys behind your Close-Range frontline for protection. Targets enemy Close-Range threats first before firing on enemy Long-Range units.',
  },
];

export const STRIKE_CRAFT_STATS = [
  { name: 'Damage', detail: 'Minimum and maximum damage a single unit deals per combat round.' },
  { name: 'Health', detail: 'Total HP a Strike Craft can sustain before destruction.' },
  { name: 'Defense', detail: 'Mitigates incoming physical damage taken during combat.' },
  { name: 'Initiative', detail: 'Determines turn order among Strike Craft within each combat round.' },
];

export const OFFICER_ROLES = [
  { name: 'Command', detail: 'Assigned to the Command slot on a ship to strengthen fleet coordination and leadership.' },
  { name: 'Engineering', detail: 'Assigned to the Engineering slot to reinforce technical output and durability.' },
  { name: 'Support', detail: 'Assigned to the Support slot to augment defensive and utility performance.' },
  { name: 'Combat', detail: 'Assigned to the Combat slot to directly amplify offensive battle stats.' },
];

export const OFFICER_RARITIES = [
  {
    rarity: 'Uncommon',
    tone: 'text-[#C4CBD6]',
    rule: 'Cannot be leveled up or used as Reserve Crew for higher rarities. Slot directly into ships or retire for currency.',
  },
  {
    rarity: 'Rare',
    tone: 'text-[#6AFFA2]',
    rule: 'Stats can be Enhanced (up to Level 4), and Rare officers have base skills, but skills cannot be Augmented.',
  },
  {
    rarity: 'Epic',
    tone: 'text-[#C084FC]',
    rule: 'Both stats (Enhance) and skills (Augment) can be upgraded up to Level 5 using matching Epic Reserve Crew.',
  },
  {
    rarity: 'Legendary',
    tone: 'text-[#FFC47E]',
    rule: 'Full access to Enhance (Level 5) and Augment (Level 5) upgrades using matching Legendary Reserve Crew.',
  },
];

export const OFFICER_ENHANCE_TABLE = [
  { level: 'Level 1', rare: '1', epic: '1', legendary: '1' },
  { level: 'Level 2', rare: '2', epic: '2', legendary: '2' },
  { level: 'Level 3', rare: '3', epic: '3', legendary: '3' },
  { level: 'Level 4', rare: '5', epic: '5', legendary: '5' },
  { level: 'Level 5', rare: '—', epic: '8', legendary: '8' },
];

export const OFFICER_AUGMENT_TABLE = [
  { skillLevel: 'Skill Lv. 1', requiredStat: 'Stat Lv. 1', epic: '1', legendary: '1' },
  { skillLevel: 'Skill Lv. 2', requiredStat: 'Stat Lv. 2', epic: '1', legendary: '1' },
  { skillLevel: 'Skill Lv. 3', requiredStat: 'Stat Lv. 3', epic: '2', legendary: '2' },
  { skillLevel: 'Skill Lv. 4', requiredStat: 'Stat Lv. 4', epic: '2', legendary: '2' },
  { skillLevel: 'Skill Lv. 5', requiredStat: 'Stat Lv. 5', epic: '3', legendary: '3' },
];
