"use client";
import { createClient } from "@/lib/supabase/client";
import type { Scores } from "@/lib/scoring";
import type { LeaderboardRow } from "@/lib/supabase/types";

// All functions degrade gracefully to no-ops when Supabase isn't configured,
// so the game is fully playable offline for a classroom demo.

export async function syncScores(scores: Scores, bestSpeedrunMs: number | null) {
  const supabase = createClient();
  if (!supabase) return;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;
  await supabase.from("scores").upsert(
    {
      user_id: user.id,
      history: scores.history,
      investigation: scores.investigation,
      diplomacy: scores.diplomacy,
      best_speedrun_ms: bestSpeedrunMs,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );
}

export async function syncEvidence(evidenceIds: string[]) {
  const supabase = createClient();
  if (!supabase) return;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;
  const rows = evidenceIds.map((evidence_id) => ({ user_id: user.id, evidence_id }));
  if (rows.length) await supabase.from("evidence").upsert(rows, { onConflict: "user_id,evidence_id" });
}

export async function syncAchievements(codes: string[]) {
  const supabase = createClient();
  if (!supabase) return;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;
  const rows = codes.map((code) => ({ user_id: user.id, code }));
  if (rows.length) await supabase.from("achievements").upsert(rows, { onConflict: "user_id,code" });
}

export async function fetchLeaderboard(limit = 10): Promise<LeaderboardRow[]> {
  const supabase = createClient();
  if (!supabase) return [];
  const { data } = await supabase.from("leaderboard").select("*").limit(limit);
  return (data as LeaderboardRow[]) ?? [];
}

/** Simple matchmaking: join a waiting match or create one. */
export async function findOrCreateMatch(promptId: string) {
  const supabase = createClient();
  if (!supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: waiting } = await supabase
    .from("debate_matches")
    .select("*")
    .eq("status", "waiting")
    .eq("prompt_id", promptId)
    .neq("player_a", user.id)
    .limit(1);

  if (waiting && waiting.length) {
    const match = waiting[0];
    await supabase.from("debate_matches")
      .update({ player_b: user.id, status: "active" })
      .eq("id", match.id);
    return { ...match, player_b: user.id, status: "active" };
  }

  const { data: created } = await supabase
    .from("debate_matches")
    .insert({ prompt_id: promptId, player_a: user.id, status: "waiting" })
    .select()
    .single();
  return created;
}

export async function submitDebateResult(matchId: string, evidenceIds: string[], breakdown: {
  accuracy: number; completeness: number; logic: number; score: number;
}) {
  const supabase = createClient();
  if (!supabase) return;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;
  await supabase.from("debate_results").insert({
    match_id: matchId, user_id: user.id, evidence_ids: evidenceIds, ...breakdown,
  });
}
