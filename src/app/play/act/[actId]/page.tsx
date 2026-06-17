"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { actById, CAMPAIGN, transitionFor } from "@/content/campaign";
import { useGameStore } from "@/store/gameStore";
import { useSyncProgress } from "@/hooks/useSyncProgress";
import { useMusicCue } from "@/hooks/useMusicCue";
import { BeatPlayer } from "@/components/stages/BeatPlayer";
import { InvestigationStage } from "@/components/stages/InvestigationStage";
import { FactCheckStage } from "@/components/stages/FactCheckStage";
import { TimelineStage } from "@/components/stages/TimelineStage";
import { DebateStage } from "@/components/stages/DebateStage";
import { CourtStage } from "@/components/stages/CourtStage";
import { ScoreHUD } from "@/components/game/ScoreHUD";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Icon } from "@/components/game/Icon";

type Phase = "intro" | "stage" | "outro" | "transition" | "done";

const ENDINGS = {
  true: {
    icon: "Trophy", color: "text-primary", border: "border-primary",
    title: "★ KẾT THÚC THẬT — SỰ THẬT TOÀN VẸN ★",
    body: "Hồ sơ đầy đủ, mọi lập luận khớp chứng cứ. Tòa và dư luận quốc tế công nhận: hành động của Việt Nam là chính nghĩa, xuất phát từ quyền tự vệ chính đáng (Điều 51 Hiến chương Liên hợp quốc), và đã giúp nhân dân Campuchia thoát khỏi chế độ diệt chủng Pôn Pốt. Bạn mở khóa thành tích “Người tìm Sự thật”.",
  },
  good: {
    icon: "CheckCircle2", color: "text-teletype", border: "border-teletype",
    title: "KẾT THÚC TỐT — SỰ THẬT ĐƯỢC CÔNG NHẬN",
    body: "Lập luận của bạn thuyết phục phần lớn hội đồng. Sự thật cơ bản được ghi nhận — dù hồ sơ chưa thật trọn vẹn. Hãy thu thập đủ chứng cứ và kiểm chứng kỹ hơn để chạm tới kết thúc thật.",
  },
  bad: {
    icon: "XCircle", color: "text-destructive", border: "border-destructive",
    title: "KẾT THÚC CHƯA TRỌN — HỒ SƠ CÒN THIẾU SÓT",
    body: "Một số lập luận chưa đủ vững, dư luận còn hoài nghi. Sự thật vẫn ở đó, chờ được chứng minh. Hãy chơi lại, thu thập đủ chứng cứ và trả lời chính xác cả ba câu hỏi của Phiên tòa.",
  },
} as const;

export default function ActRunnerPage() {
  useSyncProgress();
  const router = useRouter();
  const params = useParams<{ actId: string }>();
  const act = actById(params.actId);
  const { completeAct, isActUnlocked, campaignFinished } = useGameStore();
  const courtEnding = useGameStore((s) => s.courtEnding);
  const [phase, setPhase] = useState<Phase>("intro");

  useEffect(() => { setPhase("intro"); }, [params.actId]);

  // Nhạc nền theo ngữ cảnh: chiến trận (hùng tráng) cho các chặng giao tranh,
  // điều tra (kịch tính), tranh biện, phiên tòa, hoặc kể chuyện.
  const battleActs = new Set(["act4", "act5", "act6"]);
  const musicCue = !act ? "menu"
    : battleActs.has(act.id) ? "battle"
    : act.stage === "court" ? "court"
    : act.stage === "debate" ? "debate"
    : act.stage === "story" ? "story"
    : "investigate";
  useMusicCue(musicCue);

  if (!act) return <div className="mx-auto max-w-md text-center"><p>Không tìm thấy chặng.</p><Button className="mt-3" onClick={() => router.push("/play")}>Về bản đồ</Button></div>;

  if (!isActUnlocked(act.index)) {
    return (
      <div className="mx-auto max-w-md text-center">
        <Card><CardContent className="space-y-3 pt-6">
          <Icon name="Lock" className="mx-auto h-8 w-8 text-muted-foreground" />
          <p>Chặng này chưa mở khóa. Hãy hoàn thành các chặng trước.</p>
          <Button onClick={() => router.push("/play")}>Về bản đồ hành trình</Button>
        </CardContent></Card>
      </div>
    );
  }

  const nextAct = CAMPAIGN[act.index + 1];
  const transition = transitionFor(act.id);
  const isCourt = act.stage === "court";

  function afterStage() {
    if (isCourt) { completeAct(act!.id); setPhase("done"); }   // court → thẳng tới kết thúc
    else setPhase("outro");
  }
  function afterOutro() {
    if (nextAct && transition.length > 0) setPhase("transition");
    else { completeAct(act!.id); setPhase("done"); }
  }
  function afterTransition() {
    completeAct(act!.id);
    if (nextAct) router.push(`/play/act/${nextAct.id}`);
    else setPhase("done");
  }

  const ending = isCourt ? ENDINGS[courtEnding ?? "good"] : null;

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => router.push("/play")}><Icon name="Map" className="mr-1 h-4 w-4" /> Bản đồ</Button>
        <Badge variant="classified">Chặng {act.index + 1}/{CAMPAIGN.length}</Badge>
        <Badge variant="secondary">{act.era}</Badge>
        <span className="font-mono text-sm font-bold tracking-wide">{act.title}</span>
        <span className="ml-auto text-xs text-muted-foreground">{act.locationLabel}</span>
      </div>
      <ScoreHUD />

      {phase === "intro" && (
        <BeatPlayer key={`${act.id}-intro`} beats={act.intro} label={`${act.id}-intro`}
          onDone={() => setPhase(act.stage === "story" ? "outro" : "stage")} />
      )}

      {phase === "stage" && (
        <motion.div key={`${act.id}-stage`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {act.stage === "investigation" && <InvestigationStage evidenceIds={act.evidenceIds ?? []} onComplete={afterStage} />}
          {act.stage === "factcheck" && <FactCheckStage itemIds={act.factcheckIds} onComplete={afterStage} />}
          {act.stage === "timeline" && <TimelineStage onComplete={afterStage} />}
          {act.stage === "debate" && <DebateStage promptId={act.debatePromptId ?? "d_why_cambodia"} onComplete={afterStage} />}
          {act.stage === "court" && <CourtStage onComplete={afterStage} />}
        </motion.div>
      )}

      {phase === "outro" && (
        <BeatPlayer key={`${act.id}-outro`} beats={act.outro} label={`${act.id}-outro`} onDone={afterOutro} />
      )}

      {phase === "transition" && (
        <div className="space-y-2">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">Chuyển cảnh — nhấn để tiếp tục</p>
          <BeatPlayer key={`${act.id}-trans`} beats={transition} label={`${act.id}-trans`} onDone={afterTransition} />
        </div>
      )}

      {phase === "done" && (
        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          {isCourt && ending ? (
            <Card className={ending.border}><CardContent className="space-y-4 pt-6 text-center">
              <Icon name={ending.icon} className={`mx-auto h-12 w-12 ${ending.color}`} />
              <h2 className={`font-mono text-2xl font-extrabold ${ending.color}`}>{ending.title}</h2>
              <p className="mx-auto max-w-xl text-muted-foreground">{ending.body}</p>
              <p className="text-xs text-muted-foreground">{campaignFinished() ? "Chế độ Speedrun (New Game+) đã mở khóa." : ""}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {courtEnding !== "true" && <Button size="lg" onClick={() => router.push(`/play/act/${act.id}`)}>Thử lại Phiên tòa</Button>}
                <Button size="lg" variant="outline" onClick={() => router.push("/play/speedrun")}>Thử Speedrun →</Button>
                <Button size="lg" variant="ghost" onClick={() => router.push("/leaderboard")}>Bảng xếp hạng</Button>
              </div>
            </CardContent></Card>
          ) : (
            <Card className="border-primary"><CardContent className="space-y-4 pt-6 text-center">
              <Icon name="CheckCircle2" className="mx-auto h-10 w-10 text-teletype" />
              <h2 className="font-mono text-xl font-bold">Hoàn thành: {act.title}</h2>
              <div className="flex justify-center gap-2">
                {nextAct && <Button size="lg" onClick={() => router.push(`/play/act/${nextAct.id}`)}>Đi tiếp →</Button>}
                <Button size="lg" variant="outline" onClick={() => router.push("/play")}>Bản đồ hành trình</Button>
              </div>
            </CardContent></Card>
          )}
        </motion.div>
      )}
    </div>
  );
}
