"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { QUIZ } from "@/content/history";
import { shuffle, formatMs } from "@/lib/utils";
import { SPEEDRUN_LIMIT_MS, POINTS } from "@/lib/constants";
import { useGameStore } from "@/store/gameStore";
import { useSyncProgress } from "@/hooks/useSyncProgress";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Icon } from "@/components/game/Icon";
import { Timer } from "lucide-react";

export default function SpeedrunPage() {
  useSyncProgress();
  const speedrunUnlocked = useGameStore((s) => s.speedrunUnlocked);
  const questions = useMemo(() => shuffle(QUIZ), []);
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const startAt = useRef(0);
  const { addScore, setBestSpeedrun, bestSpeedrunMs } = useGameStore();

  useEffect(() => {
    if (!started || finished) return;
    const t = setInterval(() => {
      const e = Date.now() - startAt.current;
      setElapsed(e);
      if (e >= SPEEDRUN_LIMIT_MS) finish(e);
    }, 200);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, finished]);

  // Gate: locked until the campaign is finished (New Game+).
  if (!speedrunUnlocked) {
    return (
      <div className="mx-auto max-w-md">
        <Card><CardContent className="space-y-3 pt-6 text-center">
          <Icon name="Lock" className="mx-auto h-10 w-10 text-muted-foreground" />
          <h1 className="font-mono text-lg font-bold">SPEEDRUN bị khóa</h1>
          <p className="text-muted-foreground">Chế độ New Game+ này mở khóa sau khi bạn phá đảo chiến dịch (hoàn thành Phiên tòa Lịch sử).</p>
          <Button asChild><Link href="/play">Về bản đồ hành trình</Link></Button>
        </CardContent></Card>
      </div>
    );
  }

  function begin() { setStarted(true); startAt.current = Date.now(); }
  function finish(ms: number) { setFinished(true); setBestSpeedrun(ms); addScore("history", correct * POINTS.quizCorrect); }
  function pick(idx: number) {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === questions[i].answerIndex) setCorrect((c) => c + 1);
    setTimeout(() => {
      setPicked(null);
      if (i + 1 >= questions.length) finish(Date.now() - startAt.current); else setI((x) => x + 1);
    }, 700);
  }

  if (!started)
    return (
      <div className="mx-auto max-w-lg"><Card><CardContent className="space-y-4 pt-6 text-center">
        <Timer className="mx-auto h-10 w-10 text-primary" />
        <h1 className="font-mono text-xl font-bold">SPEEDRUN — NEW GAME+</h1>
        <p className="text-muted-foreground">Trả lời nhanh và chính xác {questions.length} câu hỏi lịch sử trong 10 phút.</p>
        {bestSpeedrunMs != null && <p className="text-sm">Kỷ lục của bạn: <span className="font-mono text-primary">{formatMs(bestSpeedrunMs)}</span></p>}
        <Button size="lg" onClick={begin}>Bắt đầu</Button>
      </CardContent></Card></div>
    );

  if (finished) {
    const acc = Math.round((correct / questions.length) * 100);
    return (
      <div className="mx-auto max-w-lg"><Card className="border-teletype"><CardContent className="space-y-2 pt-6 text-center">
        <h2 className="font-mono text-xl font-bold">Hoàn thành!</h2>
        <p className="text-3xl font-extrabold text-primary">{formatMs(elapsed)}</p>
        <p className="text-muted-foreground">Độ chính xác: {acc}% · Đúng {correct}/{questions.length}</p>
        <Button onClick={() => location.reload()}>Thử lại</Button>
      </CardContent></Card></div>
    );
  }

  const q = questions[i];
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <div className="flex items-center gap-3">
        <Badge variant="classified" className="font-mono"><Timer className="mr-1 h-3 w-3" />{formatMs(SPEEDRUN_LIMIT_MS - elapsed)}</Badge>
        <Badge variant="secondary">{i + 1}/{questions.length}</Badge>
        <div className="ml-auto w-40"><Progress value={(elapsed / SPEEDRUN_LIMIT_MS) * 100} /></div>
      </div>
      <Card><CardContent className="space-y-4 pt-6">
        <p className="font-serif text-lg">{q.prompt}</p>
        <div className="grid gap-2">
          {q.options.map((opt, idx) => {
            const state = picked === null ? "" : idx === q.answerIndex ? "border-teletype bg-teletype/10" : idx === picked ? "border-destructive bg-destructive/10" : "opacity-60";
            return <button key={idx} onClick={() => pick(idx)} disabled={picked !== null}
              className={`rounded-md border-2 border-border p-3 text-left transition hover:border-primary ${state}`}>{opt}</button>;
          })}
        </div>
      </CardContent></Card>
    </div>
  );
}
