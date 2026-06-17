import type { ScoreCategory } from "@/types/game";
import { COURT_QUESTIONS, DEBATE_PROMPTS, evidenceById } from "@/content/history";

export interface Scores { history: number; investigation: number; diplomacy: number; }
export const emptyScores = (): Scores => ({ history: 0, investigation: 0, diplomacy: 0 });
export const totalScore = (s: Scores) => s.history + s.investigation + s.diplomacy;

export function addScore(base: Scores, cat: ScoreCategory, amount: number): Scores {
  return { ...base, [cat]: Math.max(0, base[cat] + amount) };
}

/** Score a set of selected evidence ids against a debate prompt. */
export function scoreDebate(promptId: string, selected: string[]) {
  const prompt = DEBATE_PROMPTS.find((p) => p.id === promptId);
  if (!prompt) return { accuracy: 0, completeness: 0, logic: 0, score: 0 };
  const key = new Set(prompt.keyEvidenceIds);
  const sel = Array.from(new Set(selected));
  const correct = sel.filter((id) => key.has(id)).length;
  const wrong = sel.filter((id) => !key.has(id)).length;

  // accuracy: share of selected that are correct (0-100)
  const accuracy = sel.length ? Math.round((correct / sel.length) * 100) : 0;
  // completeness: share of key evidence covered (0-100)
  const completeness = Math.round((correct / key.size) * 100);
  // logic: penalise irrelevant/contradictory picks
  const logic = Math.max(0, 100 - wrong * 20);

  const score = Math.round(accuracy * 0.4 + completeness * 0.4 + logic * 0.2);
  return { accuracy, completeness, logic, score };
}

/** Score a court answer (selected evidence vs required). */
export function scoreCourt(questionId: string, selected: string[]) {
  const q = COURT_QUESTIONS.find((c) => c.id === questionId);
  if (!q) return { correct: 0, total: 0, passed: false, missing: [] as string[] };
  const req = new Set(q.requiredEvidenceIds);
  const sel = new Set(selected);
  const correct = q.requiredEvidenceIds.filter((id) => sel.has(id)).length;
  const missing = q.requiredEvidenceIds.filter((id) => !sel.has(id));
  const passed = correct === req.size && selected.every((id) => req.has(id));
  return { correct, total: req.size, passed, missing };
}

/** Which categories does a list of evidence contribute to (for display). */
export function evidenceCategories(ids: string[]): ScoreCategory[] {
  const set = new Set<ScoreCategory>();
  ids.forEach((id) => evidenceById(id)?.supports.forEach((c) => set.add(c)));
  return Array.from(set);
}
