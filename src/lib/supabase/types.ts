// Hand-written DB types matching supabase/migrations/0001_init.sql.
// (For a generated version run: supabase gen types typescript --linked > src/lib/supabase/database.types.ts)
export interface Profile {
  id: string; username: string; avatar_url: string | null;
  created_at: string; updated_at: string;
}
export interface ScoreRow {
  id: string; user_id: string; history: number; investigation: number;
  diplomacy: number; total: number; best_speedrun_ms: number | null; updated_at: string;
}
export interface LeaderboardRow {
  user_id: string; username: string; avatar_url: string | null;
  history: number; investigation: number; diplomacy: number; total: number;
  best_speedrun_ms: number | null; updated_at: string;
}
export interface AchievementRow { id: string; user_id: string; code: string; unlocked_at: string; }
export interface EvidenceRow { id: string; user_id: string; evidence_id: string; collected_at: string; }
export interface DebateMatch {
  id: string; prompt_id: string; player_a: string | null; player_b: string | null;
  status: "waiting" | "active" | "finished"; created_at: string;
}
export interface DebateResult {
  id: string; match_id: string; user_id: string; evidence_ids: string[];
  accuracy: number; completeness: number; logic: number; score: number;
  is_winner: boolean | null; ranking_delta: number; created_at: string;
}
