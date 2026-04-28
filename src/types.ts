export type Level = 'Beginner' | 'Intermediate' | 'Advanced';
export type Depth = 'Simple' | 'Medium' | 'Deep';
export type TimeBudget = 2 | 10 | 30 | 60;

export type TopicCategory =
  | 'Coverage'
  | 'Formation'
  | 'Run'
  | 'Pass'
  | 'Team';

export interface Section {
  heading: string;
  bullets?: string[];
  body?: string;
}

export interface DiagramPlayer {
  side: 'O' | 'D';
  label: string;
  x: number;
  y: number;
}

export interface DiagramZone {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
}

export interface DiagramRoute {
  d: string;
  dashed?: boolean;
}

export interface Diagram {
  caption?: string;
  players: DiagramPlayer[];
  zones?: DiagramZone[];
  routes?: DiagramRoute[];
}

export interface Lesson {
  id: string;
  category: TopicCategory;
  name: string;
  shortDesc: string;
  level: Level;
  tags?: string[];
  // Three depths of teaching
  simple: Section[];
  medium: Section[];
  deep: Section[];
  diagram?: Diagram;
  // Cross-references
  beats?: string[];      // ids it beats (e.g. coverage ids)
  beatenBy?: string[];   // ids it loses to
  bestVs?: string[];     // ids it works best against
}

export interface QuizOption {
  text: string;
  correct?: boolean;
}

export interface QuizQuestion {
  id: string;
  topicId?: string;          // links back to a Lesson
  category: TopicCategory;
  prompt: string;
  options: QuizOption[];
  explain: string;           // teacher correction
  diagram?: Diagram;         // optional picture question
}

export interface Team {
  id: string;
  name: string;
  league: 'NFL' | 'D1';
  conference?: string;
  offense: {
    scheme: string;
    keyConcepts: string[];
    famousPlayers: string[];
    coach?: string;
  };
  defense: {
    scheme: string;
    keyConcepts: string[];
    famousPlayers: string[];
    coordinator?: string;
  };
  strengths: string[];
  weaknesses: string[];
  wrinkles: string[];
}

export interface Profile {
  name: string;
  level: Level;
  adaptive: boolean;
  favoriteTeams: string[];
  createdAt: number;
}

export interface Progress {
  xp: number;
  completedLessons: string[];   // lesson ids viewed at >= medium depth
  quizAnswered: number;
  quizCorrect: number;
  weakTopics: string[];          // ids missed in quiz
  badges: string[];              // badge ids
  byCategory: Record<TopicCategory, { viewed: number; total: number }>;
}
