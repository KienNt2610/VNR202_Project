"use client";
import { SmartImg } from "@/components/game/SmartImg";
import { bgCandidates } from "@/lib/assets";
import { EVIDENCE } from "@/content/history";
import { useGameStore } from "@/store/gameStore";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lock } from "lucide-react";

const SCENES = [
  { key: "menu", name: "Màn hình chính — Đêm hội đèn lồng" },
  { key: "newsroom", name: "Tòa soạn quốc tế (1980)" },
  { key: "border", name: "Biên giới Tây Nam" },
  { key: "phnompenh", name: "Phnôm Pênh hồi sinh (7/1/1979)" },
  { key: "north_border", name: "Biên giới phía Bắc (17/2/1979)" },
  { key: "un", name: "Liên hợp quốc" },
  { key: "court", name: "Phiên tòa Lịch sử" },
];

export default function GalleryPage() {
  const owned = useGameStore((s) => s.evidence);
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="font-mono text-lg font-bold tracking-wide">THƯ VIỆN CG</h1>

      <section>
        <h2 className="mb-2 font-mono text-sm uppercase tracking-widest text-muted-foreground">Phân cảnh</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SCENES.map((s) => (
            <Card key={s.key} className="overflow-hidden">
              <div className="relative aspect-video">
                <SmartImg candidates={bgCandidates(s.key)} alt={s.name} cover />
              </div>
              <CardContent className="pt-3"><p className="text-sm font-semibold">{s.name}</p></CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-2 font-mono text-sm uppercase tracking-widest text-muted-foreground">
          Chứng cứ ({owned.length}/{EVIDENCE.length})
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {EVIDENCE.map((e) => {
            const has = owned.includes(e.id);
            return (
              <Card key={e.id} className={has ? "" : "opacity-60"}>
                <CardContent className="space-y-1 pt-4">
                  <div className="flex items-center justify-between">
                    <Badge variant={has ? "classified" : "secondary"}>{has ? e.type : "chưa mở khóa"}</Badge>
                    {!has && <Lock className="h-4 w-4 text-muted-foreground" />}
                  </div>
                  <h3 className="font-serif font-bold">{has ? e.title : "???"}</h3>
                  <p className="text-sm text-muted-foreground">{has ? e.summary : "Thu thập trong chiến dịch để mở khóa."}</p>
                  {has && <p className="font-mono text-xs text-primary">{e.source}</p>}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
