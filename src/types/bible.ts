// Chronological Bible data structure
export interface BibleBook {
  id: string;
  name: string;
  chronologicalOrder: number;
  traditionalOrder: number;
  period: string;
  periodDescription: string;
  chapters: number;
  testament: 'old' | 'new';
  tags: string[];

  // Book Introduction fields
  overview?: string;
  details?: {
    author: string;
    period: string;
    context: string;
    audience: string;
    purpose: string;
  };
  impact?: {
    connections: string;
    theologicalRelevance: string;
    practicalApplication: string[];
  };
}

export interface BibleChapter {
  bookId: string;
  chapter: number;
  verses: BibleVerse[];
}

export interface BibleVerse {
  number: number;
  text: string;
}

export interface Devotional {
  id: string;
  title: string;
  date: string;
  category: string;
  verseReference: string;
  verseText: string;
  content: string;
  practicalApplication: string[];
  suggestedPrayer: string;
  isRead?: boolean;
  isSaved?: boolean;
}

export interface Sermon {
  id: string;
  // Metadata
  title: string;
  preacher?: string;
  series?: string;
  themeTags: string[];
  bookTags: string[];
  duration: number; // in minutes
  mediaType: 'youtube' | 'spotify' | 'audio' | 'text';
  mediaUrl: string;
  thumbnailUrl?: string;
  createdAt: string;

  // Content
  keyText: string;
  supportTexts: string[];
  bigIdea: string;
  intro: string;
  context: string;
  outline: {
    heading: string;
    explanation: string;
    references: string[];
    applications: string[];
    illustration?: string;
  }[];
  conclusion: string;
  callToAction: string;
  prayer: string;

  // Extra
  discussionQuestions: string[];
  weekChallenge: string[];

  // Helper flags
  isSaved?: boolean;
}

export interface BibleStudy {
  id: string;
  title: string;
  theme: string;
  description: string;
  category: 'Antigo Testamento' | 'Novo Testamento' | 'Temas Cristãos';
  baseText: string;
  content: string[];
  duration: string;
  isCompleted?: boolean;
}

export interface ReadingPlan {
  id: string;
  title: string;
  description: string;
  totalWeeks: number;
  totalDays: number;
  icon: string;
  color: string;
  weeks: PlanWeek[];
}

export interface PlanWeek {
  weekNumber: number;
  title: string;
  days: PlanDay[];
}

export interface PlanDay {
  dayNumber: number;
  readings: string[];
  isCompleted?: boolean;
}

export interface UserProgress {
  currentPlanId?: string;
  streak: number;
  badges: string[];
  completedDays: string[];
  favorites: string[];
  notes: Record<string, string>;
}
