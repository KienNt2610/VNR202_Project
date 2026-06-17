"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { Beat, ScoreCategory } from "@/types/game";
import { evidenceById, characterById } from "@/content/history";
import { useGameStore } from "@/store/gameStore";
import { SceneBackground } from "@/components/game/SceneBackground";
import { CharacterSprite } from "@/components/game/CharacterSprite";
import { Button } from "@/components/ui/button";
import { POINTS } from "@/lib/constants";
import { ChevronLeft, ChevronsRight, Play, Pause, ScrollText, EyeOff, X } from "lucide-react";

const TYPE_MS = 18;

export function BeatPlayer({ beats, onDone, label }: { beats: Beat[]; onDone: () => void; label?: string }) {
  const router = useRouter();
  const [i, setI] = useState(0);
  const [reply, setReply] = useState<string | null>(null);
  const [shown, setShown] = useState(0);          // typewriter char count
  const [auto, setAuto] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [showLog, setShowLog] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [history, setHistory] = useState<{ name: string; text: string }[]>([]);
  const { collectEvidence, addScore, markNodeSeen, checkAchievements } = useGameStore();
  const beat = beats[i];

  // resolve background: last beat (<= i) that defines one
  const bgKey = useMemo(() => {
    for (let k = i; k >= 0; k--) if (beats[k]?.backgroundPrompt) return beats[k].backgroundPrompt;
    return undefined;
  }, [beats, i]);

  const text = reply ?? beat?.text ?? "";
  const speaker = reply ? beat?.speaker : beat?.speaker;
  const name = speaker && speaker !== "narrator" ? (characterById(speaker)?.name ?? speaker) : "";
  const fullyTyped = shown >= text.length;

  // typewriter
  useEffect(() => {
    setShown(0);
    if (!text) return;
    const t = setInterval(() => setShown((s) => { if (s >= text.length) { clearInterval(t); return s; } return s + 1; }), TYPE_MS);
    return () => clearInterval(t);
  }, [text]);

  // record history when a line first shows
  useEffect(() => {
    if (beat && !reply) setHistory((h) => [...h, { name: name || "—", text: beat.text }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  // auto-advance
  useEffect(() => {
    if (!auto || !fullyTyped || beat?.choices || reply) return;
    const t = setTimeout(() => advance(), 1500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, fullyTyped, i, reply]);

  if (!beat) { onDone(); return null; }

  function unlock(evId?: string) {
    if (!evId) return;
    collectEvidence(evId);
    const ev = evidenceById(evId);
    addScore(ev?.supports[0] ?? "history", POINTS.evidenceCollected);
    setToast(`Chứng cứ mới: ${ev?.title ?? evId}`);
    setTimeout(() => setToast(null), 2400);
    checkAchievements();
  }
  function advance() {
    if (reply) { setReply(null); proceed(); return; }
    proceed();
  }
  function proceed() {
    if (beat.unlocksEvidence) unlock(beat.unlocksEvidence);
    markNodeSeen(`${label ?? "beat"}-${i}`);
    if (i + 1 >= beats.length) onDone(); else setI(i + 1);
  }
  function choose(c: NonNullable<Beat["choices"]>[number]) {
    if (c.score) Object.entries(c.score).forEach(([k, v]) => addScore(k as ScoreCategory, v as number));
    if (c.reply) { setReply(c.reply); } else { proceed(); }
  }
  function onBoxClick() {
    if (hidden) { setHidden(false); return; }
    if (!fullyTyped) { setShown(text.length); return; }  // reveal
    if (reply || !beat.choices) advance();
  }
  function back() { if (i > 0) { setReply(null); setI(i - 1); } }

  const showChoices = fullyTyped && !reply && !!beat.choices && !hidden;

  return (
    <SceneBackground bgKey={bgKey} className="relative min-h-[460px] rounded-lg sm:min-h-[520px]">
      <div className="relative h-[460px] sm:h-[520px]" onClick={onBoxClick}>
        <CharacterSprite id={beat.characterOnScreen} active />

        {/* toast */}
        <AnimatePresence>
          {toast && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="absolute left-1/2 top-3 z-30 -translate-x-1/2 rounded-md border border-primary bg-card/95 px-4 py-2 text-sm font-semibold text-primary shadow-xl">
              📎 {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* choices float above the box */}
        {showChoices && (
          <div className="absolute inset-x-0 bottom-[150px] z-30 mx-auto flex max-w-2xl flex-col gap-2 px-4">
            {beat.choices!.map((c, idx) => (
              <motion.button key={idx} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.06 }}
                onClick={(e) => { e.stopPropagation(); choose(c); }}
                className="rounded-md border border-primary/70 bg-black/70 px-4 py-2.5 text-left font-serif text-foreground backdrop-blur transition hover:border-primary hover:bg-primary/20">
                ► {c.text}
              </motion.button>
            ))}
          </div>
        )}

        {/* dialogue box */}
        {!hidden && (
          <div className="absolute inset-x-0 bottom-0 z-20">
            {/* control bar */}
            <div className="mb-1 flex items-center justify-end gap-1 px-3">
              {[
                { ic: ChevronLeft, fn: back, t: "Lùi" },
                { ic: auto ? Pause : Play, fn: () => setAuto((a) => !a), t: "Tự động" },
                { ic: ChevronsRight, fn: () => (fullyTyped ? ((reply || !beat.choices) && advance()) : setShown(text.length)), t: "Bỏ qua" },
                { ic: ScrollText, fn: () => setShowLog(true), t: "Nhật ký" },
                { ic: EyeOff, fn: () => setHidden(true), t: "Ẩn" },
                { ic: X, fn: () => router.push("/play"), t: "Thoát" },
              ].map(({ ic: Ic, fn, t }, k) => (
                <button key={k} title={t} onClick={(e) => { e.stopPropagation(); fn(); }}
                  className="rounded p-1.5 text-foreground/70 transition hover:bg-white/10 hover:text-foreground">
                  <Ic className="h-4 w-4" />
                </button>
              ))}
            </div>
            <div className="relative border-t-2 border-primary/60 bg-gradient-to-b from-black/80 to-black/92 px-6 pb-6 pt-7 backdrop-blur-sm">
              {name && (
                <div className="absolute -top-3 left-6 rounded bg-accent px-3 py-0.5 text-sm font-bold uppercase tracking-wide text-accent-foreground shadow">
                  {name}
                </div>
              )}
              <p className="min-h-[3.5em] font-serif text-lg leading-relaxed text-foreground">
                {text.slice(0, shown)}
                {fullyTyped && (reply || !beat.choices) && <span className="ml-1 animate-pulse text-primary">▾</span>}
              </p>
            </div>
          </div>
        )}

        {hidden && (
          <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded bg-black/60 px-3 py-1 text-xs text-foreground/70">Nhấn để hiện thoại</div>
        )}
      </div>

      {/* history log */}
      {showLog && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/70 p-4" onClick={() => setShowLog(false)}>
          <div className="max-h-[80%] w-full max-w-lg overflow-y-auto rounded-lg border border-border bg-card p-5" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between"><h3 className="font-mono font-bold">NHẬT KÝ HỘI THOẠI</h3>
              <Button size="sm" variant="ghost" onClick={() => setShowLog(false)}><X className="h-4 w-4" /></Button></div>
            <div className="space-y-2 text-sm">
              {history.map((h, k) => (<p key={k}><span className="font-bold text-primary">{h.name}: </span>{h.text}</p>))}
            </div>
          </div>
        </div>
      )}
    </SceneBackground>
  );
}
