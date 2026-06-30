"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { CAMPAIGN } from "@/content/campaign";
import { EVIDENCE } from "@/content/history";
import { useGameStore } from "@/store/gameStore";
import { useSyncProgress } from "@/hooks/useSyncProgress";
import { useMusicCue } from "@/hooks/useMusicCue";
import { SmartImg } from "@/components/game/SmartImg";
import { bgCandidates } from "@/lib/assets";
import { ScoreHUD } from "@/components/game/ScoreHUD";
import { Icon } from "@/components/game/Icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";

// Vị trí 9 trạm trên bản đồ (theo % chiều rộng/cao của ảnh, bám đường mòn).
const NODES: { x: number; y: number }[] = [
  { x: 15, y: 27 }, { x: 26, y: 41 }, { x: 31, y: 60 }, { x: 44, y: 71 }, { x: 51, y: 51 },
  { x: 60, y: 34 }, { x: 70, y: 46 }, { x: 80, y: 58 }, { x: 88, y: 39 },
];

const stageLabel: Record<string, string> = {
  story: "Cốt truyện", investigation: "Điều tra", factcheck: "Kiểm chứng",
  timeline: "Dòng thời gian", debate: "Tranh biện", court: "Phiên tòa",
};

export default function JourneyMapPage() {
  useSyncProgress();
  useMusicCue("menu");
  const completed = useGameStore((s) => s.completedActs);
  const evidence = useGameStore((s) => s.evidence);
  const isActUnlocked = useGameStore((s) => s.isActUnlocked);
  const speedrunUnlocked = useGameStore((s) => s.speedrunUnlocked);
  const pct = Math.round((completed.length / CAMPAIGN.length) * 100);
  const currentIndex = CAMPAIGN.findIndex((a) => !completed.includes(a.id));
  const [hover, setHover] = useState<number | null>(null);
  const focus = hover ?? (currentIndex === -1 ? CAMPAIGN.length - 1 : currentIndex);
  const focusAct = CAMPAIGN[focus];

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <div>
        <h1 className="font-mono text-xl font-extrabold tracking-widest text-primary">BẢN ĐỒ HÀNH TRÌNH</h1>
        <p className="text-sm text-muted-foreground">Chiến dịch điều tra 1975–1981. Bấm vào trạm sáng để chơi; hoàn thành để mở trạm kế.</p>
      </div>
      <ScoreHUD />
      <div className="flex items-center gap-3">
        <Badge variant="secondary">Tiến trình: {completed.length}/{CAMPAIGN.length}</Badge>
        <Badge variant="secondary">Chứng cứ: {evidence.length}/{EVIDENCE.length}</Badge>
        <div className="ml-auto w-40"><Progress value={pct} /></div>
      </div>

      {/* MAP */}
      <div className="relative w-full overflow-hidden rounded-xl border border-border shadow-lg" style={{ aspectRatio: "1024 / 572" }}>
        <div className="absolute inset-0"><SmartImg candidates={bgCandidates("journey")} alt="Bản đồ hành trình" cover /></div>
        <div className="absolute inset-0 bg-black/5" />

        {CAMPAIGN.map((act, i) => {
          const pos = NODES[i] ?? { x: 50, y: 50 };
          const done = completed.includes(act.id);
          const unlocked = isActUnlocked(i);
          const current = i === currentIndex;
          return (
            <div key={act.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              {/* label on hover/current */}
              {(hover === i || current) && (
                <div className="pointer-events-none absolute bottom-[140%] left-1/2 z-20 w-40 -translate-x-1/2 rounded-md border border-border bg-card/95 px-2 py-1 text-center shadow-lg">
                  <div className="font-mono text-[10px] text-muted-foreground">{act.era} · {stageLabel[act.stage]}</div>
                  <div className="text-xs font-bold leading-tight">{act.title}</div>
                </div>
              )}
              {unlocked ? (
                <Link href={`/play/act/${act.id}`}>
                  <motion.div whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.92 }}
                    animate={current ? { scale: [1, 1.12, 1] } : {}} transition={current ? { repeat: Infinity, duration: 1.6 } : {}}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-[3px] font-mono text-sm font-bold shadow-lg ring-2 ring-black/30 sm:h-11 sm:w-11
                      ${done ? "border-teletype bg-teletype text-black"
                        : current ? "border-[#ffd98f] bg-accent text-accent-foreground"
                        : "border-[#f3e4cf] bg-card text-foreground"}`}>
                    {done ? <Icon name="Check" className="h-5 w-5" /> : i + 1}
                  </motion.div>
                </Link>
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-[3px] border-border bg-black/60 text-muted-foreground shadow-lg ring-2 ring-black/30 sm:h-11 sm:w-11">
                  <Icon name="Lock" className="h-4 w-4" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* caption + action for focused act */}
      <Card>
        <CardContent className="flex flex-col items-start gap-3 pt-5 sm:flex-row sm:items-center">
          <Icon name={focusAct.icon} className="h-8 w-8 shrink-0 text-primary" />
          <div className="flex-1">
            <div className="font-mono text-[11px] text-muted-foreground">Chặng {focus + 1}/{CAMPAIGN.length} · {focusAct.era} · {stageLabel[focusAct.stage]}</div>
            <h3 className="font-serif text-lg font-bold leading-tight">{focusAct.title}</h3>
            <p className="text-sm text-muted-foreground">{focusAct.summary}</p>
          </div>
          {isActUnlocked(focus)
            ? <Button asChild size="lg"><Link href={`/play/act/${focusAct.id}`}>{completed.includes(focusAct.id) ? "Chơi lại" : currentIndex === focus ? "Tiếp tục →" : "Vào chặng"}</Link></Button>
            : <Button size="lg" variant="ghost" disabled><Icon name="Lock" className="mr-1 h-4 w-4" /> Đang khóa</Button>}
        </CardContent>
      </Card>

      {/* legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-full bg-teletype" /> Đã qua</span>
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-full bg-accent" /> Đang ở</span>
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded-full border-2 border-[#f3e4cf] bg-card" /> Mở</span>
        <span className="flex items-center gap-1"><Icon name="Lock" className="h-3 w-3" /> Khóa</span>
      </div>

      <Card className={speedrunUnlocked ? "border-primary" : "opacity-70"}>
        <CardContent className="flex items-center gap-4 pt-5">
          <Icon name="Timer" className={`h-8 w-8 ${speedrunUnlocked ? "text-primary" : "text-muted-foreground"}`} />
          <div className="flex-1">
            <h3 className="font-semibold">Speedrun — New Game+</h3>
            <p className="text-sm text-muted-foreground">{speedrunUnlocked ? "Đã mở khóa! Chơi lại toàn chiến dịch và đua thời gian." : "Mở khóa sau khi phá đảo (hoàn thành Phiên tòa Lịch sử)."}</p>
          </div>
          {speedrunUnlocked
            ? <Button asChild><Link href="/play/speedrun">Bắt đầu</Link></Button>
            : <Button variant="ghost" disabled><Icon name="Lock" className="mr-1 h-4 w-4" /> Khóa</Button>}
        </CardContent>
      </Card>
    </div>
  );
}
