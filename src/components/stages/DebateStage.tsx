"use client";
import { useMemo, useState } from "react";
import { DEBATE_PROMPTS, EVIDENCE, evidenceById } from "@/content/history";
import { scoreDebate } from "@/lib/scoring";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EvidenceCard } from "@/components/game/EvidenceCard";
import { POINTS } from "@/lib/constants";
import { Swords, CheckCircle2, XCircle } from "lucide-react";

// Chơi đơn — nhiều HIỆP phản biện liên tiếp với một nhà báo hoài nghi (do máy mô phỏng).
export function DebateStage({ onComplete }: { promptId?: string; onComplete: () => void }) {
  const rounds = DEBATE_PROMPTS;
  const ownedIds = useGameStore((s) => s.evidence);
  const { recordDebateWin, addScore, checkAchievements } = useGameStore();

  const [ri, setRi] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [result, setResult] = useState<null | { you: number; opp: number; win: boolean }>(null);
  const [wins, setWins] = useState(0);
  const [finished, setFinished] = useState(false);

  const prompt = rounds[ri];
  const oppScore = useMemo(() => scoreDebate(prompt.id, prompt.keyEvidenceIds.slice(0, 1)).score, [prompt]);
  const breakdown = scoreDebate(prompt.id, selected);

  function toggle(id: string) {
    if (!ownedIds.includes(id) || result) return;
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }
  function submit() {
    const you = breakdown.score;
    const win = you >= oppScore && you > 0;
    setResult({ you, opp: oppScore, win });
    if (win) { setWins((w) => w + 1); addScore("diplomacy", 10); } else addScore("diplomacy", 3);
  }
  function next() {
    const isLast = ri + 1 >= rounds.length;
    if (!isLast) { setRi(ri + 1); setSelected([]); setResult(null); return; }
    const totalWins = wins; // wins đã cộng ở submit
    if (totalWins >= Math.ceil(rounds.length / 2)) { recordDebateWin(); addScore("diplomacy", POINTS.debateWin); }
    checkAchievements();
    setFinished(true);
  }

  if (finished) {
    const overall = wins >= Math.ceil(rounds.length / 2);
    return (
      <Card className={overall ? "border-teletype" : "border-folder"}><CardContent className="space-y-3 pt-6 text-center">
        <Swords className={`mx-auto h-10 w-10 ${overall ? "text-teletype" : "text-folder"}`} />
        <h3 className="font-mono text-xl font-bold">{overall ? "🏆 Bạn đã thắng cuộc tranh biện!" : "Cuộc tranh biện kết thúc"}</h3>
        <p className="text-muted-foreground">Thắng {wins}/{rounds.length} hiệp phản biện.</p>
        <Button size="lg" onClick={onComplete}>Tiếp tục →</Button>
      </CardContent></Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Badge variant="classified"><Swords className="mr-1 h-3 w-3" />Hiệp {ri + 1}/{rounds.length}</Badge>
        <Badge variant="secondary">Đã thắng: {wins}</Badge>
      </div>

      <Card><CardHeader>
        <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-destructive">Luận điệu của nhà báo hoài nghi:</div>
        <CardTitle className="font-serif text-lg">“{prompt.question}”</CardTitle>
      </CardHeader>
        <CardContent>
          <p className="mb-2 text-sm text-muted-foreground">Chọn các chứng cứ tạo nên lập luận phản bác chính xác và đầy đủ. <span className="font-mono text-xs">({prompt.source})</span></p>
          <div className="flex flex-wrap gap-4 text-sm">
            <span>Chính xác: <b className="text-teletype">{breakdown.accuracy}%</b></span>
            <span>Đầy đủ: <b className="text-folder">{breakdown.completeness}%</b></span>
            <span>Logic: <b className="text-primary">{breakdown.logic}%</b></span>
            <span className="ml-auto">Điểm: <b className="text-primary">{breakdown.score}</b></span>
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
          <Button size="lg" disabled={selected.length === 0} onClick={submit}>Phản bác</Button>
        </>
      ) : (
        <Card className={result.win ? "border-teletype" : "border-destructive"}><CardContent className="space-y-3 pt-6">
          <h3 className={`flex items-center gap-2 font-bold ${result.win ? "text-teletype" : "text-destructive"}`}>
            {result.win ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
            {result.win ? "Bạn phản bác thuyết phục hơn!" : "Lập luận chưa đủ sức nặng cho hiệp này"}
          </h3>
          <div className="flex gap-6 font-mono"><span>Bạn: <b className="text-primary">{result.you}</b></span><span>Nhà báo hoài nghi: <b>{result.opp}</b></span></div>
          <div>
            <p className="text-sm font-semibold">Lập luận phản bác chuẩn gồm:</p>
            <ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">
              {prompt.keyEvidenceIds.map((id) => <li key={id}>{evidenceById(id)?.title}</li>)}
            </ul>
          </div>
          <Button size="lg" onClick={next}>{ri + 1 >= rounds.length ? "Kết thúc tranh biện →" : "Hiệp tiếp theo →"}</Button>
        </CardContent></Card>
      )}
    </div>
  );
}
