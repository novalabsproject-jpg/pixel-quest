import { MonarchStats, NoteScroll, CalendarQuest, ForestMapPath, CompletionData } from './types';

export const initialMonarch: MonarchStats = {
  dynastyName: "",
  monarchTitle: "Novice Scholar",
  level: 1,
  xp: 0,
  xpNeeded: 100,
  crystals: 0,
  streakDays: 0,
  isSignedIn: false, // will represent if the local character profile has been created
  lastPresenceDate: ""
};

export const initialScrolls: NoteScroll[] = [
  {
    id: "scroll-1",
    title: "Tome of Basic Alchemy & Herb Blending",
    category: "Alchemy",
    content: "Combining nightshade seeds with moon dew under a crescent lunar phase creates a draft of pure cognitive focus. Ensures continuous study length increments of +15 minutes.",
    levelRequired: 1,
    isUnlocked: true,
    dateDiscovered: "Discovered Today"
  },
  {
    id: "scroll-2",
    title: "Cosmic Alignments & Astral Charting",
    category: "Astronomy",
    content: "Observing the constellation of the Phoenix on the 12th day of the Celestial cycle reveals hidden multipliers. Perfect for planning multi-day productivity sprints.",
    levelRequired: 2,
    isUnlocked: false,
    dateDiscovered: "Locked (Requires Level 2)"
  },
  {
    id: "scroll-3",
    title: "The Chronicle of the Ruined Spires",
    category: "History",
    content: "Centuries ago, the Great Archive collapsed due to forgotten schedules. Let this record motivate thy present study; consistency is the shield of kingdoms.",
    levelRequired: 3,
    isUnlocked: false,
    dateDiscovered: "Locked (Requires Level 3)"
  },
  {
    id: "scroll-4",
    title: "Sacred Runes of Diligent Focus",
    category: "Runes",
    content: "Carving the Rune of 'Teiwaz' (Focus) upon thy study slate will repel the distraction sprites. Each task completed while this rune is visualized adds a 5% XP buffer.",
    levelRequired: 4,
    isUnlocked: false,
    dateDiscovered: "Locked (Requires Level 4)"
  },
  {
    id: "scroll-5",
    title: "Fauna of the Whisperwood Forest",
    category: "Herbalism",
    content: "The elder moss grows only upon the north side of the ancient trunks. It stores crystals of raw cognitive power that react specifically to deep-focus sessions.",
    levelRequired: 5,
    isUnlocked: false,
    dateDiscovered: "Locked (Requires Level 5)"
  },
  {
    id: "scroll-6",
    title: "Statecraft: Organizing Sovereign Cohorts",
    category: "Statecraft",
    content: "Delegation and task sequencing are the cornerstones of rule. Maps created in the Wood of Decision allow sequential unlocking of resource channels.",
    levelRequired: 6,
    isUnlocked: false,
    dateDiscovered: "Locked (Requires Level 6)"
  }
];

export const initialCalendarQuests: CalendarQuest[] = [
  { id: "quest-1", title: "Morning Potion Brew & Incantation Study", day: 24, difficulty: "Novice", isCompleted: false, soulReward: { xp: 150, crystals: 5 } },
  { id: "quest-2", title: "Harvest Nightshade near the Whispering Tree", day: 25, difficulty: "Adequate", isCompleted: false, soulReward: { xp: 250, crystals: 12 } },
  { id: "quest-3", title: "Decipher the Codex of forgotten glyphs", day: 26, difficulty: "Legendary", isCompleted: false, soulReward: { xp: 500, crystals: 25 } },
  { id: "quest-4", title: "Clean the Alchemy Lab glassware", day: 26, difficulty: "Novice", isCompleted: false, soulReward: { xp: 100, crystals: 3 } },
  { id: "quest-5", title: "Align the Chronometer telescope array", day: 27, difficulty: "Adequate", isCompleted: false, soulReward: { xp: 300, crystals: 15 } },
  { id: "quest-6", title: "Submit Royal Tax Ledger calculations", day: 28, difficulty: "Legendary", isCompleted: false, soulReward: { xp: 600, crystals: 30 } },
];

export const initialForestPaths: ForestMapPath[] = [
  {
    id: "path-1",
    name: "Whisperwood Thicket Path",
    description: "A narrow trail through dense, glowing elderberries. Great for starting your trial.",
    unlocked: true,
    nodes: [
      { id: "node-1-1", title: "Gatherting Fire-Lilies", taskDescription: "Collect 5 fire-lilies to heat the copper alembics.", order: 1, status: "available", xpReward: 100, crystalReward: 4 },
      { id: "node-1-2", title: "Weave Vine Rope", taskDescription: "Secure the wooden scaffolding to descend the moss canyon.", order: 2, status: "locked", xpReward: 150, crystalReward: 8 },
      { id: "node-1-3", title: "Befriend the Stone Golem", taskDescription: "Solve the slate-carved riddle blocking the ancient archway.", order: 3, status: "locked", xpReward: 300, crystalReward: 15 }
    ]
  },
  {
    id: "path-2",
    name: "Sunken Canopy Spires",
    description: "Elevated structures built upon great banyan tree trunks. Extreme height, extreme focus.",
    unlocked: false,
    nodes: [
      { id: "node-2-1", title: "Repair the Rope Bridge", taskDescription: "Collect oak planks under starlight to bridge the gap.", order: 1, status: "locked", xpReward: 200, crystalReward: 10 },
      { id: "node-2-2", title: "Light the Beacon Sconce", taskDescription: "Ignite the pure blue-flame crystal at the tallest branch.", order: 2, status: "locked", xpReward: 250, crystalReward: 12 },
      { id: "node-2-3", title: "Offer Mana to the Great Eagle", taskDescription: "Maintain a study stretch of 60 mins to summon the mount.", order: 3, status: "locked", xpReward: 400, crystalReward: 20 }
    ]
  }
];

export const initialCompletionStats: CompletionData[] = [
  { dayName: "MoonDay", completedCount: 0, failedCount: 0, crystalsHarvested: 0 },
  { dayName: "FireDay", completedCount: 0, failedCount: 0, crystalsHarvested: 0 },
  { dayName: "WaterDay", completedCount: 0, failedCount: 0, crystalsHarvested: 0 },
  { dayName: "WindDay", completedCount: 0, failedCount: 0, crystalsHarvested: 0 },
  { dayName: "EarthDay", completedCount: 0, failedCount: 0, crystalsHarvested: 0 },
  { dayName: "LightDay", completedCount: 0, failedCount: 0, crystalsHarvested: 0 },
  { dayName: "SunDay", completedCount: 0, failedCount: 0, crystalsHarvested: 0 }
];
