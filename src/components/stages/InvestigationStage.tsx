"use client";
import { useState } from "react";
import { evidenceById } from "@/content/history";
import { useGameStore } from "@/store/gameStore";
import { EvidenceCard } from "@/components/game/EvidenceCard";
import { EvidencePuzzle } from "@/components/game/EvidencePuzzle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { POINTS } from "@/lib/constants";
import { Search, Lock } from "lucide-react";

/** Mỗi chứng cứ phải GIẢI ĐỐ mới thu thập được (mang tính trinh thám). */
export function InvestigationStage({ evidenceIds, onComplete }: { evidenceIds: string[]; onComplete: () => void }) {
  const owned = useGameStore((s) => s.evidence);
  const { collectEvidence, addScore, checkAchievements } = useGameStore();
  const here = evidenceIds.map((id) => evidenceById(id)!).filter(Boolean);
  const collectedHere = here.filter((e) => owned.includes(e.id)).length;
  const allDone = collectedHere >= here.length;
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = activeId ? evidenceById(activeId) : null;

  function solved(id: string) {
    if (!owned.includes(id)) {
      collectEvidence(id);
      const ev = evidenceById(id);
      addScore(ev?.supports[0] ?? "investigation", POINTS.evidenceCollected);
      addScore("investigation", 3);
      checkAchievements();
    }
    setActiveId(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary"><Search className="mr-1 h-3 w-3" />Manh mối: {collectedHere}/{here.length}</Badge>
        <span className="text-sm text-muted-foreground">Khám nghiệm từng hồ sơ và giải đố để lập chứng cứ.</span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {here.map((e) => {
          const got = owned.includes(e.id);
          return (
            <div key={e.id} className="space-y-2">
              {got ? (
                <EvidenceCard evidence={e} owned />
              ) : (
                <button onClick={() => setActiveId(e.id)}
                  className="relative flex h-full min-h-[150px] w-full flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-folder/60 bg-card/60 p-4 text-center transition hover:border-stamp hover:bg-card">
                  <Lock className="h-6 w-6 text-folder" />
                  <span className="font-mono text-xs uppercase tracking-wide text-muted-foreground">Hồ sơ chưa giải mã</span>
                  <span className="text-sm font-semibold text-primary">Khám nghiệm →</span>
                </button>
              )}
              <Button size="sm" className="w-full" disabled={got} onClick={() => setActiveId(e.id)}>
                {got ? "✓ Đã lập hồ sơ" : "Giải đố để thu thập"}
              </Button>
            </div>
          );
        })}
      </div>

      <Button size="lg" disabled={!allDone} onClick={onComplete}>
        {allDone ? "Hoàn tất điều tra →" : `Còn ${here.length - collectedHere} manh mối chưa giải`}
      </Button>

      {active && <EvidencePuzzle evidence={active} onSolved={() => solved(active.id)} onCancel={() => setActiveId(null)} />}
    </div>
  );
}
