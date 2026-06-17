"use client";
import { useState } from "react";
import { DEBATE_PROMPTS, EVIDENCE, evidenceById } from "@/content/history";
import { scoreDebate } from "@/lib/scoring";
import { shuffle } from "@/lib/utils";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/hooks/useAuth";
import { findOrCreateMatch, submitDebateResult } from "@/lib/services/gameService";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EvidenceCard } from "@/components/game/EvidenceCard";
import { POINTS } from "@/lib/constants";

export function DebateStage({ promptId, onComplete }: { promptId: string; onComplete: () => void }) {
  const { configured } = useAuth();
  const ownedIds = useGameStore((s) => s.evidence);
  const { recordDebateWin, addScore, checkAchievements } = useGameStore();
  const prompt = DEBATE_PROMPTS.find((p) => p.id === promptId) ?? DEBATE_PROMPTS[0];
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState<null | { you: number; opp: number; win: boolean }>(null);
  const [matching, setMatching] = useState(false);
  const [matchInfo, setMatchInfo] = useState("");

  function toggle(id: string) {
    if (!ownedIds.includes(id)) return;
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }
  async function submit() {
    setMatching(true);
    let oppPick: string[];
    if (configured) {
      const match = await findOrCreateMatch(prompt.id);
      setMatchInfo(match?.status === "active" ? "Đã ghép cặp với đối thủ!" : "Đang chờ đối thủ — tạm đấu với AI.");
      const me = scoreDebate(prompt.id, selected);
      if (match?.id) await submitDebateResult(match.id, selected, me);
    } else setMatchInfo("Chế độ ngoại tuyến — đối thủ AI.");
    oppPick = shuffle(prompt.keyEvidenceIds).slice(0, Math.max(2, prompt.keyEvidenceIds.length - 1));
    const you = scoreDebate(prompt.id, selected).score;
    const opp = scoreDebate(prompt.id, oppPick).score;
    const win = you >= opp;
    setResult({ you, opp, win });
    if (win) { recordDebateWin(); addScore("diplomacy", POINTS.debateWin); } else addScore("diplomacy", 8);
    checkAchievements();
    setMatching(false);
  }
  const breakdown = scoreDebate(prompt.id, selected);

  return (
    <div className="space-y-4">
      <Card><CardHeader><CardTitle className="font-serif text-lg">{prompt.question}</CardTitle></CardHeader>
        <CardContent>
          <div className="mb-1 flex items-center gap-2">
            <Badge variant="secondary">{configured ? "PvP trực tuyến" : "Ngoại tuyến (AI)"}</Badge>
            <span className="text-xs text-muted-foreground">Chấm theo: chính xác · đầy đủ · logic. ({prompt.source})</span>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <span>Chính xác: <b className="text-teletype">{breakdown.accuracy}%</b></span>
            <span>Đầy đủ: <b className="text-folder">{breakdown.completeness}%</b></span>
            <span>Logic: <b className="text-primary">{breakdown.logic}%</b></span>
            <span className="ml-auto">Dự kiến: <b className="text-primary">{breakdown.score}</b></span>
          </div>
        </CardContent>
      </Card>

      {!result ? (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EVIDENCE.map((e) => (
              <EvidenceCard key={e.id} evidence={e} owned={ownedIds.includes(e.id)} selected={selected.includes(e.id)} onClick={() => toggle(e.id)} />
            ))}
          </div>
          <Button size="lg" disabled={selected.length === 0 || matching} onClick={submit}>
            {matching ? "Đang ghép cặp…" : "Trình bày lập luận"}
          </Button>
        </>
      ) : (
        <Card className={result.win ? "border-teletype" : "border-destructive"}><CardContent className="space-y-3 pt-6">
          <h3 className="font-mono text-xl font-bold">{result.win ? "🏆 BẠN THẮNG!" : "Bạn thua hiệp này"}</h3>
          <p className="text-sm text-muted-foreground">{matchInfo}</p>
          <div className="flex gap-6 font-mono"><span>Bạn: <b className="text-primary">{result.you}</b></span><span>Đối thủ: <b>{result.opp}</b></span></div>
          <div>
            <p className="text-sm font-semibold">Lập luận chuẩn gồm:</p>
            <ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">
              {prompt.keyEvidenceIds.map((id) => <li key={id}>{evidenceById(id)?.title}</li>)}
            </ul>
          </div>
          <div className="flex gap-2">
            {!result.win && <Button variant="outline" onClick={() => { setResult(null); setSelected([]); }}>Thử lại</Button>}
            <Button size="lg" onClick={onComplete}>Tiếp tục →</Button>
          </div>
        </CardContent></Card>
      )}
    </div>
  );
}
