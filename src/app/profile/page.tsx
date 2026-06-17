"use client";
import { useAuth } from "@/hooks/useAuth";
import { useGameStore } from "@/store/gameStore";
import { totalScore } from "@/lib/scoring";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProfilePage() {
  const { user, configured } = useAuth();
  const { scores, evidence, achievements, reset } = useGameStore();
  return (
    <div className="mx-auto max-w-lg space-y-4">
      <Card><CardHeader><CardTitle>Hồ sơ điều tra viên</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>Tài khoản: <b>{configured ? (user?.email ?? "Chưa đăng nhập") : "Ngoại tuyến"}</b></p>
          <p>Tổng điểm: <b className="text-primary">{totalScore(scores)}</b></p>
          <p>Chứng cứ đã thu thập: <b>{evidence.length}</b></p>
          <p>Thành tích: <b>{achievements.length}</b></p>
          <div className="flex gap-2 pt-2">
            {!user && configured && <Button asChild><Link href="/auth/login">Đăng nhập</Link></Button>}
            <Button variant="outline" onClick={() => { if (confirm("Xóa toàn bộ tiến trình cục bộ?")) reset(); }}>Đặt lại tiến trình</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
