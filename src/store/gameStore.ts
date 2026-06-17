"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ScoreCategory } from "@/types/game";
import { emptyScores, type Scores } from "@/lib/scoring";
import { TOTAL_EVIDENCE, FACTCHECK, ACHIEVEMENTS } from "@/content/history";
import { CAMPAIGN, TOTAL_ACTS } from "@/content/campaign";

interface GameState {
  scores: Scores;
  evidence: string[];
  completedActs: string[];
  storyProgress: Record<string, boolean>;
  storyNodeSeen: string[];
  factcheckMistakes: number;
  factcheckCorrect: number;
  timelineCompleted: boolean;
  achievements: string[];
  bestSpeedrunMs: number | null;
  speedrunUnlocked: boolean;
  debateWins: number;
  courtCompleted: boolean;
  courtEnding: "bad" | "good" | "true" | null;
  courtCorrect: number;

  addScore: (cat: ScoreCategory, amount: number) => void;
  collectEvidence: (id: string) => void;
  hasEvidence: (id: string) => boolean;
  completeAct: (actId: string) => void;
  isActUnlocked: (index: number) => boolean;
  currentActIndex: () => number;
  campaignFinished: () => boolean;
  completeChapter: (chapterId: string) => void;
  markNodeSeen: (nodeId: string) => void;
  recordFactcheck: (correct: boolean) => void;
  setTimelineCompleted: () => void;
  setBestSpeedrun: (ms: number) => void;
  recordDebateWin: () => void;
  setCourtCompleted: () => void;
  setCourtResult: (correct: number, ending: "bad" | "good" | "true") => void;
  unlock: (code: string) => void;
  checkAchievements: () => void;
  reset: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      scores: emptyScores(),
      evidence: [],
      completedActs: [],
      storyProgress: {},
      storyNodeSeen: [],
      factcheckMistakes: 0,
      factcheckCorrect: 0,
      timelineCompleted: false,
      achievements: [],
      bestSpeedrunMs: null,
      speedrunUnlocked: false,
      debateWins: 0,
      courtCompleted: false,
      courtEnding: null,
      courtCorrect: 0,

      addScore: (cat, amount) =>
        set((s) => ({ scores: { ...s.scores, [cat]: Math.max(0, s.scores[cat] + amount) } })),

      collectEvidence: (id) =>
        set((s) => (s.evidence.includes(id) ? s : { evidence: [...s.evidence, id] })),
      hasEvidence: (id) => get().evidence.includes(id),

      completeAct: (actId) =>
        set((s) => {
          const completedActs = s.completedActs.includes(actId) ? s.completedActs : [...s.completedActs, actId];
          const finished = completedActs.length >= TOTAL_ACTS;
          return { completedActs, speedrunUnlocked: s.speedrunUnlocked || finished };
        }),
      isActUnlocked: (index) => {
        if (index <= 0) return true;
        const prev = CAMPAIGN[index - 1];
        return get().completedActs.includes(prev.id);
      },
      currentActIndex: () => {
        const done = get().completedActs;
        const idx = CAMPAIGN.findIndex((a) => !done.includes(a.id));
        return idx === -1 ? TOTAL_ACTS - 1 : idx;
      },
      campaignFinished: () => get().completedActs.length >= TOTAL_ACTS,

      completeChapter: (chapterId) =>
        set((s) => ({ storyProgress: { ...s.storyProgress, [chapterId]: true } })),
      markNodeSeen: (nodeId) =>
        set((s) => (s.storyNodeSeen.includes(nodeId) ? s : { storyNodeSeen: [...s.storyNodeSeen, nodeId] })),

      recordFactcheck: (correct) =>
        set((s) => correct
          ? { factcheckCorrect: s.factcheckCorrect + 1 }
          : { factcheckMistakes: s.factcheckMistakes + 1 }),

      setTimelineCompleted: () => set({ timelineCompleted: true }),
      setBestSpeedrun: (ms) =>
        set((s) => ({ bestSpeedrunMs: s.bestSpeedrunMs == null ? ms : Math.min(s.bestSpeedrunMs, ms) })),
      recordDebateWin: () => set((s) => ({ debateWins: s.debateWins + 1 })),
      setCourtCompleted: () => set({ courtCompleted: true }),
      setCourtResult: (correct, ending) => set({ courtCorrect: correct, courtEnding: ending, courtCompleted: true }),

      unlock: (code) =>
        set((s) => (s.achievements.includes(code) ? s : { achievements: [...s.achievements, code] })),

      checkAchievements: () => {
        const s = get();
        const grant = (c: string) => { if (!get().achievements.includes(c)) get().unlock(c); };
        if (s.evidence.length >= TOTAL_EVIDENCE) grant("historian");
        if (s.factcheckCorrect >= FACTCHECK.length && s.factcheckMistakes === 0) grant("factchecker");
        if (s.factcheckCorrect >= FACTCHECK.length) grant("diplomat");
        if (s.completedActs.length >= TOTAL_ACTS) grant("investigator");
        if (s.debateWins > 0) grant("debate_master");
        if (s.courtEnding === "true") grant("truth_seeker");
      },

      reset: () => set({
        scores: emptyScores(), evidence: [], completedActs: [], storyProgress: {}, storyNodeSeen: [],
        factcheckMistakes: 0, factcheckCorrect: 0, timelineCompleted: false,
        achievements: [], bestSpeedrunMs: null, speedrunUnlocked: false, debateWins: 0, courtCompleted: false, courtEnding: null, courtCorrect: 0,
      }),
    }),
    { name: "operation-truth-save" },
  ),
);

export const achievementMeta = (code: string) => ACHIEVEMENTS.find((a) => a.id === code);
