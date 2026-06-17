"use client";
import { useGameStore } from "@/store/gameStore";
import { totalScore } from "@/lib/scoring";
import { BookOpen, Search, Handshake } from "lucide-react";

export function ScoreHUD() {
  const scores = useGameStore((s) => s.scores);
  const total = totalScore(scores);
  const item = (Icon: typeof BookOpen, label: string, val: number, color: string) => (
    <div className="flex items-center gap-1.5">
      <Icon className={`h-4 w-4 ${color}`} />
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="font-mono text-sm font-bold">{val}</span>
    </div>
  );
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-md border border-border bg-card/70 px-4 py-2 backdrop-blur">
      {item(BookOpen, "Lịch sử", scores.history, "text-folder")}
      {item(Search, "Điều tra", scores.investigation, "text-teletype")}
      {item(Handshake, "Ngoại giao", scores.diplomacy, "text-classified")}
      <div className="ml-auto flex items-center gap-1.5">
        <span className="text-xs uppercase tracking-wide text-muted-foreground">Tổng</span>
        <span className="font-mono text-lg font-extrabold text-primary">{total}</span>
      </div>
    </div>
  );
}
