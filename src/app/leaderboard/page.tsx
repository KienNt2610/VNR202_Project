"use client";
import { useLeaderboard } from "@/hooks/useLeaderboard";
import { useGameStore } from "@/store/gameStore";
import { useAuth } from "@/hooks/useAuth";
import { totalScore } from "@/lib/scoring";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Crown } from "lucide-react";

export default function LeaderboardPage() {
  const { data = [], isLoading } = useLeaderboard(10);
  const { configured } = useAuth();
  const scores = useGameStore((s) => s.scores);
  const myTotal = totalScore(scores);

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center gap-2">
        <Trophy className="h-6 w-6 text-primary" />
        <h1 className="font-mono text-lg font-bold tracking-wide">BẢNG XẾP HẠNG TOÀN CẦU</h1>
        <Badge variant="secondary" className="ml-auto">Top 10 · cập nhật thời gian thực</Badge>
      </div>

      {!configured && (
        <Card className="border-folder"><CardContent className="pt-5 text-sm text-muted-foreground">
          Chưa cấu hình Supabase nên bảng xếp hạng trực tuyến trống. Điểm cục bộ của bạn: <b className="text-primary">{myTotal}</b>.
          Thêm khóa Supabase vào <code>.env.local</code> để bật bảng xếp hạng realtime cho 30–50 người chơi.
        </CardContent></Card>
      )}

      <Card><CardHeader><CardTitle>Xếp hạng theo Tổng điểm</CardTitle></CardHeader>
        <CardContent className="space-y-1">
          {isLoading && <p className="text-sm text-muted-foreground">Đang tải…</p>}
          {!isLoading && data.length === 0 && configured && <p className="text-sm text-muted-foreground">Chưa có người chơi nào. Hãy là người đầu tiên!</p>}
          {data.map((row, i) => (
            <div key={row.user_id} className="flex items-center gap-3 rounded-md border border-border px-3 py-2">
              <span className={`w-6 text-center font-mono font-bold ${i === 0 ? "text-primary" : "text-muted-foreground"}`}>
                {i === 0 ? <Crown className="mx-auto h-4 w-4" /> : i + 1}
              </span>
              <span className="flex-1 font-semibold">{row.username}</span>
              <span className="font-mono text-xs text-muted-foreground">LS {row.history} · ĐT {row.investigation} · NG {row.diplomacy}</span>
              <span className="font-mono text-lg font-extrabold text-primary">{row.total}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
