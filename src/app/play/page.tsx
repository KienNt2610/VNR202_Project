"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { CAMPAIGN } from "@/content/campaign";
import { EVIDENCE } from "@/content/history";
import { useGameStore } from "@/store/gameStore";
import { useSyncProgress } from "@/hooks/useSyncProgress";
import { useMusicCue } from "@/hooks/useMusicCue";
import { ScoreHUD } from "@/components/game/ScoreHUD";
import { Icon } from "@/components/game/Icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";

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

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <h1 className="font-mono text-xl font-extrabold tracking-widest text-primary">BẢN ĐỒ HÀNH TRÌNH</h1>
        <p className="text-sm text-muted-foreground">Một chiến dịch điều tra liền mạch dọc dòng thời gian 1975–1981. Hoàn thành từng chặng để mở khóa chặng tiếp theo.</p>
      </div>

      <ScoreHUD />

      <div className="flex items-center gap-3">
        <Badge variant="secondary">Tiến trình: {completed.length}/{CAMPAIGN.length} chặng</Badge>
        <Badge variant="secondary">Chứng cứ: {evidence.length}/{EVIDENCE.length}</Badge>
        <div className="ml-auto w-40"><Progress value={pct} /></div>
      </div>

      <div className="relative space-y-2">
        {/* vertical spine */}
        <div className="absolute bottom-4 left-[26px] top-4 w-0.5 bg-border" aria-hidden />
        {CAMPAIGN.map((act, i) => {
          const done = completed.includes(act.id);
          const unlocked = isActUnlocked(i);
          const current = i === currentIndex;
          return (
            <motion.div key={act.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
              <div className={`relative flex items-center gap-4 rounded-lg border p-3 pl-4 ${current ? "border-primary bg-card" : done ? "border-teletype/40 bg-card/70" : unlocked ? "border-border bg-card/70" : "border-border bg-card/30 opacity-55"}`}>
                <div className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-4 ring-background ${done ? "bg-teletype text-black" : current ? "bg-primary text-primary-foreground" : unlocked ? "bg-secondary text-foreground" : "bg-muted text-muted-foreground"}`}>
                  {done ? <Icon name="Check" className="h-5 w-5" /> : unlocked ? <Icon name={act.icon} className="h-4 w-4" /> : <Icon name="Lock" className="h-4 w-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-muted-foreground">{act.era}</span>
                    <Badge variant="outline" className="px-1.5 py-0 text-[10px]">{stageLabel[act.stage]}</Badge>
                  </div>
                  <h3 className="truncate font-serif font-bold">{act.title}</h3>
                  <p className="truncate text-xs text-muted-foreground">{act.summary}</p>
                </div>
                <div className="shrink-0">
                  {unlocked ? (
                    <Button asChild size="sm" variant={current ? "default" : "outline"}>
                      <Link href={`/play/act/${act.id}`}>{done ? "Chơi lại" : current ? "Tiếp tục →" : "Vào"}</Link>
                    </Button>
                  ) : (
                    <Button size="sm" variant="ghost" disabled>Khóa</Button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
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
