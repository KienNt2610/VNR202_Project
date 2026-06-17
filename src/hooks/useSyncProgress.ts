"use client";
import { useEffect, useRef } from "react";
import { useGameStore } from "@/store/gameStore";
import { syncScores, syncEvidence, syncAchievements } from "@/lib/services/gameService";

/** Debounced sync of local store -> Supabase whenever key state changes. */
export function useSyncProgress() {
  const scores = useGameStore((s) => s.scores);
  const evidence = useGameStore((s) => s.evidence);
  const achievements = useGameStore((s) => s.achievements);
  const best = useGameStore((s) => s.bestSpeedrunMs);
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    clearTimeout(t.current);
    t.current = setTimeout(() => {
      syncScores(scores, best);
      syncEvidence(evidence);
      syncAchievements(achievements);
    }, 1200);
    return () => clearTimeout(t.current);
  }, [scores, evidence, achievements, best]);
}
