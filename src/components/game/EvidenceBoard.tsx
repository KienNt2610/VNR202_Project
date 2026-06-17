"use client";
import { EVIDENCE } from "@/content/history";
import { useGameStore } from "@/store/gameStore";
import { EvidenceCard } from "./EvidenceCard";

export function EvidenceBoard() {
  const owned = useGameStore((s) => s.evidence);
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {EVIDENCE.map((e) => (
        <EvidenceCard key={e.id} evidence={e} owned={owned.includes(e.id)} />
      ))}
    </div>
  );
}
