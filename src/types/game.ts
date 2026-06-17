// ============================================================
// OPERATION TRUTH — Core game type definitions
// ============================================================

export type GameMode =
  | "story"
  | "investigation"
  | "timeline"
  | "factcheck"
  | "speedrun"
  | "debate"
  | "court";

export type ScoreCategory = "history" | "investigation" | "diplomacy";

/** A single sourced historical fact extracted from the textbook. */
export interface HistoricalFact {
  id: string;
  text: string;
  /** Citation back to the source textbook (page numbers). */
  source: string;
}

/** Timeline event used by the Timeline Puzzle mode. */
export interface TimelineEvent {
  id: string;
  date: string;        // display date, e.g. "3/5/1975"
  sortKey: number;     // YYYYMMDD for ordering / validation
  year: 1975 | 1976 | 1977 | 1978 | 1979 | 1980 | 1981;
  title: string;
  description: string;
  source: string;
}

/** Character / witness used in story + investigation. */
export interface Character {
  id: string;
  name: string;
  role: string;
  faction: "vietnam" | "cambodia" | "international" | "press" | "un";
  bio: string;
  portraitPrompt: string;   // AI-image prompt
  portrait?: string;        // optional resolved asset path
}

/** A collectible piece of evidence for the Evidence Board. */
export interface Evidence {
  id: string;
  title: string;
  type: "testimony" | "document" | "newspaper" | "map" | "photo" | "treaty";
  summary: string;
  fact: string;             // the sourced historical claim it supports
  source: string;
  location: InvestigationLocationId;
  imagePrompt: string;
  /** Score categories this evidence contributes to when used. */
  supports: ScoreCategory[];
}

export type InvestigationLocationId =
  | "cambodia"
  | "vietnam_border"
  | "united_nations"
  | "international_press";

export interface InvestigationLocation {
  id: InvestigationLocationId;
  name: string;
  description: string;
  backgroundPrompt: string;
  evidenceIds: string[];
}

/** Multiple-choice historical quiz question. */
export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  source: string;
  category: ScoreCategory;
}

/** Fact-check statement: real information vs misinformation. */
export interface FactCheckItem {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
  source: string;
}

/** Debate prompt + the evidence that constitutes a strong argument. */
export interface DebatePrompt {
  id: string;
  question: string;
  /** Evidence ids that form a historically accurate, complete argument. */
  keyEvidenceIds: string[];
  source: string;
}

/** Final Historical Court question. */
export interface CourtQuestion {
  id: string;
  question: string;
  /** Evidence the player must assemble to answer correctly. */
  requiredEvidenceIds: string[];
  modelAnswer: string;
  source: string;
}

export interface AchievementDef {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide icon name
}

/** Story (visual novel) structures. */
export interface DialogueChoice {
  text: string;
  next: string;               // next node id
  unlocksEvidence?: string;   // evidence id
  relationship?: { characterId: string; delta: number };
  score?: Partial<Record<ScoreCategory, number>>;
}

export interface StoryNode {
  id: string;
  speaker?: string;           // character id or "narrator"
  text: string;
  backgroundPrompt?: string;
  background?: string;
  characterOnScreen?: string; // character id
  next?: string;              // linear progression (if no choices)
  choices?: DialogueChoice[];
  unlocksEvidence?: string;
  end?: boolean;
}

export interface StoryChapter {
  id: string;
  title: string;
  summary: string;
  nodes: StoryNode[];
  startNode: string;
}

// ============================================================
// CAMPAIGN (linear story-driven progression)
// ============================================================
export type StageType = "story" | "investigation" | "factcheck" | "timeline" | "debate" | "court";

/** A single narrative beat used for transitions between stages. */
export interface Beat {
  speaker?: string;            // character id or "narrator"
  text: string;
  backgroundPrompt?: string;
  background?: string;
  characterOnScreen?: string;
  unlocksEvidence?: string;
  choices?: {
    text: string;
    score?: Partial<Record<ScoreCategory, number>>;
    reply?: string;            // optional one-line reaction shown before continuing
  }[];
}

/** One act = a chronological chapter combining narrative + a gameplay stage. */
export interface Act {
  id: string;
  index: number;
  era: string;                 // display era, e.g. "1975" / "1980"
  title: string;
  locationLabel: string;       // e.g. "Tòa soạn New York"
  summary: string;
  icon: string;                // lucide icon name
  stage: StageType;
  intro: Beat[];               // played before the stage
  outro: Beat[];               // played after the stage
  transition?: Beat[];         // cutscene leading to the NEXT act (click to advance)
  // stage configuration
  evidenceIds?: string[];      // investigation: evidence available/collectible here
  factcheckIds?: string[];     // factcheck: which statements
  debatePromptId?: string;     // debate: which prompt
}
