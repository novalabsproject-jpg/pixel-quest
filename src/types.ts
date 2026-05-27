/**
 * Types for the Pixel Kingdom Study & Task Manager
 */

export interface MonarchStats {
  dynastyName: string;
  monarchTitle: string; // e.g., Arch-Mage, Grand Botanist
  level: number;
  xp: number;
  xpNeeded: number;
  crystals: number;
  streakDays: number;
  isSignedIn: boolean;
  lastPresenceDate: string;
  attendedDays?: string[];
  googleUser?: {
    email: string;
    displayName: string;
    photoURL?: string;
  };
}

export interface NoteScroll {
  id: string;
  title: string;
  category: 'Alchemy' | 'Astronomy' | 'History' | 'Runes' | 'Herbalism' | 'Statecraft';
  content: string;
  levelRequired: number;
  isUnlocked: boolean;
  dateDiscovered: string;
}

export interface CalendarQuest {
  id: string;
  title: string;
  day: number; // Day of current celestial phase (1-30)
  difficulty: 'Novice' | 'Adequate' | 'Legendary';
  isCompleted: boolean;
  soulReward: { xp: number; crystals: number };
}

export interface ForestMapPath {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  nodes: ForestNode[];
}

export interface ForestNode {
  id: string;
  title: string;
  taskDescription: string;
  order: number; // Step 1, 2, 3
  status: 'locked' | 'available' | 'completed';
  xpReward: number;
  crystalReward: number;
}

export interface CompletionData {
  dayName: string; // e.g., "MoonDay", "FireDay"
  completedCount: number;
  failedCount: number;
  crystalsHarvested: number;
}

export interface ScholarAccount {
  username: string;
  passwordHash: string; // Stored hashed/Base64 or secure string
  dynastyName: string;
  monarchTitle: string;
  stats: MonarchStats;
}
