"use client";
import { ACHIEVEMENTS } from "@/content/history";
import { useGameStore } from "@/store/gameStore";
import { Card, CardContent } from "@/components/ui/card";
import { Icon } from "@/components/game/Icon";
import { Lock } from "lucide-react";

export default function AchievementsPage() {
  const unlocked = useGameStore((s) => s.achievements);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="font-mono text-lg font-bold tracking-wide">THÀNH TÍCH</h1>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {ACHIEVEMENTS.map((a) => {
          const has = unlocked.includes(a.id);
          return (
            <Card key={a.id} className={has ? "border-primary" : "opacity-70"}>
              <CardContent className="flex items-center gap-4 pt-5">
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${has ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"}`}>
                  {has ? <Icon name={a.icon} className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                </div>
                <div>
                  <h3 className="font-semibold">{a.name}</h3>
                  <p className="text-sm text-muted-foreground">{a.description}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
