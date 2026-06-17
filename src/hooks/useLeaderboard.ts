"use client";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { fetchLeaderboard } from "@/lib/services/gameService";
import { createClient } from "@/lib/supabase/client";

export function useLeaderboard(limit = 10) {
  const query = useQuery({
    queryKey: ["leaderboard", limit],
    queryFn: () => fetchLeaderboard(limit),
    refetchInterval: 15000,
  });

  // Realtime: refetch on any score change for instant updates.
  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;
    const channel = supabase
      .channel("rt-leaderboard")
      .on("postgres_changes", { event: "*", schema: "public", table: "scores" }, () => query.refetch())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return query;
}
