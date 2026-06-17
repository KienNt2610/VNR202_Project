"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FACTCHECK } from "@/content/history";
import { shuffle } from "@/lib/utils";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { POINTS } from "@/lib/constants";
import { CheckCircle2, XCircle, ThumbsUp, ThumbsDown } from "lucide-react";

export function FactCheckStage({ itemIds, onComplete }: { itemIds?: string[]; onComplete: () => void }) {
  const items = useMemo(() => shuffle(itemIds?.length ? FACTCHECK.filter((f) => itemIds.includes(f.id)) : FACTCHECK), [itemIds]);
  const [i, setI] = useState(0);
  const [reveal, setReveal] = useState<null | { correct: boolean }>(null);
  const { addScore, recordFactcheck, checkAchievements } = useGameStore();
  const item = items[i];

  function answer(saysTrue: boolean) {
    if (reveal) return;
    const isCorrect = saysTrue === item.isTrue;
    setReveal({ correct: isCorrect });
    recordFactcheck(isCorrect);
    addScore("investigation", isCorrect ? POINTS.factCheckCorrect : POINTS.factCheckWrong);
  }
  function next() {
    setReveal(null);
    if (i + 1 >= items.length) { checkAchievements(); onComplete(); } else setI(i + 1);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Badge variant="secondary">{i + 1}/{items.length}</Badge>
        <div className="ml-auto w-40"><Progress value={(i / items.length) * 100} /></div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={item.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
          <Card className="paper border-folder/60"><CardContent className="space-y-4 pt-6">
            <p className="font-serif text-xl text-ink">“{item.statement}”</p>
            {!reveal ? (
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button className="flex-1" onClick={() => answer(true)}><ThumbsUp className="mr-1 h-4 w-4" /> THÔNG TIN THẬT</Button>
                <Button className="flex-1" variant="destructive" onClick={() => answer(false)}><ThumbsDown className="mr-1 h-4 w-4" /> SAI LỆCH</Button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className={`flex items-center gap-2 font-bold ${reveal.correct ? "text-teletype" : "text-destructive"}`}>
                  {reveal.correct ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                  {reveal.correct ? "Chính xác!" : "Chưa đúng."}
                </div>
                <p className="text-ink/85">{item.explanation}</p>
                <p className="font-mono text-xs text-stamp">Nguồn: {item.source}</p>
                <Button onClick={next} className="w-full">{i + 1 >= items.length ? "Hoàn tất →" : "Tiếp theo →"}</Button>
              </div>
            )}
          </CardContent></Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
