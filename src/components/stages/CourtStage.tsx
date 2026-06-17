"use client";
import { useState } from "react";
import { COURT_QUESTIONS, EVIDENCE, evidenceById, TOTAL_EVIDENCE } from "@/content/history";
import { scoreCourt } from "@/lib/scoring";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EvidenceCard } from "@/components/game/EvidenceCard";
import { POINTS } from "@/lib/constants";

export function CourtStage({ onComplete }: { onComplete: () => void }) {
  const ownedIds = useGameStore((s) => s.evidence);
  const factcheckMistakes = useGameStore((s) => s.factcheckMistakes);
  const debateWins = useGameStore((s) => s.debateWins);
  const { addScore, setCourtResult, checkAchievements } = useGameStore();

  const [qi, setQi] = useState(0);
  const [tray, setTray] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<null | { ok: boolean; correct: number; total: number }>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const q = COURT_QUESTIONS[qi];
  const SLOTS = q.requiredEvidenceIds.length;
  const trayFull = tray.length >= SLOTS;

  function toggle(id: string) {
    if (feedback) return;
    if (!ownedIds.includes(id)) return;
    setTray((t) => {
      if (t.includes(id)) return t.filter((x) => x !== id);
      if (t.length >= SLOTS) return t;
      return [...t, id];
    });
  }

  function submit() {
    const v = scoreCourt(q.id, tray);
    setFeedback({ ok: v.passed, correct: v.correct, total: SLOTS });
    if (v.passed) { setCorrectCount((c) => c + 1); addScore("history", POINTS.courtCorrect * SLOTS); addScore("diplomacy", 8); }
    else addScore("history", v.correct * 4);
  }

  function next() {
    const isLast = qi + 1 >= COURT_QUESTIONS.length;
    if (!isLast) { setQi(qi + 1); setTray([]); setFeedback(null); return; }
    // ── tính kết thúc ──
    const total = COURT_QUESTIONS.length;
    const allEvidence = ownedIds.length >= TOTAL_EVIDENCE;
    const cleanFactcheck = factcheckMistakes === 0;
    let ending: "bad" | "good" | "true";
    if (correctCount >= total && allEvidence && cleanFactcheck) ending = "true";
    else if (correctCount >= Math.ceil(total * 0.67)) ending = "good";
    else ending = "bad";
    setCourtResult(correctCount, ending);
    checkAchievements();
    onComplete();
  }

  return (
    <div className="space-y-4">
      <Card><CardHeader><CardTitle className="font-serif text-lg">{q.question}</CardTitle></CardHeader>
        <CardContent>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <Badge variant="classified">Câu {qi + 1}/{COURT_QUESTIONS.length}</Badge>
            <Badge variant="secondary">Chỉ {SLOTS} khe — phải ĐÚNG và ĐỦ</Badge>
            <Badge variant="outline">Đã đúng: {correctCount}</Badge>
            <span className="font-mono text-xs text-muted-foreground">{q.source}</span>
          </div>
          <div className="min-h-[60px] rounded-md border-2 border-dashed border-folder/50 p-3">
            <span className="text-xs uppercase tracking-wide text-muted-foreground">Khay lập luận ({tray.length}/{SLOTS})</span>
            <div className="mt-1 flex flex-wrap gap-2">
              {tray.length === 0 && <span className="text-sm text-muted-foreground">Chọn đúng {SLOTS} chứng cứ then chốt.</span>}
              {tray.map((id) => <Badge key={id} variant="secondary" className="cursor-pointer" onClick={() => toggle(id)}>{evidenceById(id)?.title} ✕</Badge>)}
            </div>
          </div>
          <p className="mt-2 text-xs text-folder">Lưu ý: chọn sai vẫn tiếp tục — nhưng kết cục phụ thuộc số câu trả lời đúng.</p>
        </CardContent>
      </Card>

      {!feedback ? (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EVIDENCE.map((e) => {
              const owned = ownedIds.includes(e.id);
              const blockedFull = !tray.includes(e.id) && trayFull;
              return (
                <EvidenceCard key={e.id} evidence={e} owned={owned && !blockedFull}
                  selected={tray.includes(e.id)} onClick={() => toggle(e.id)} />
              );
            })}
          </div>
          <Button size="lg" disabled={!trayFull} onClick={submit}>
            {trayFull ? "Trình bày trước tòa" : `Cần chọn đủ ${SLOTS} chứng cứ`}
          </Button>
        </>
      ) : (
        <Card className={feedback.ok ? "border-teletype" : "border-destructive"}><CardContent className="space-y-3 pt-6">
          <h3 className={`font-bold ${feedback.ok ? "text-teletype" : "text-destructive"}`}>
            {feedback.ok ? "✓ Lập luận được tòa chấp nhận." : `Tòa chưa thuyết phục — đúng ${feedback.correct}/${feedback.total} chứng cứ then chốt.`}
          </h3>
          <p className="text-sm text-muted-foreground">
            {feedback.ok ? "Chứng cứ khớp. Tiếp tục câu hỏi kế." : "Lập luận này sẽ ảnh hưởng tới kết cục cuối cùng. Hồ sơ vẫn được tiếp tục."}
          </p>
          <Button onClick={next}>{qi + 1 >= COURT_QUESTIONS.length ? "Nghe tuyên án →" : "Câu tiếp theo →"}</Button>
        </CardContent></Card>
      )}
    </div>
  );
}
