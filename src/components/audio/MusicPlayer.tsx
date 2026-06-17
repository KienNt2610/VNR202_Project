"use client";
import { useEffect, useRef } from "react";
import { useMusicStore } from "@/store/musicStore";

// cue → file (thả file .mp3 đúng tên vào public/audio/). Thiếu file => im lặng, không lỗi.
const FILES: Record<string, string> = {
  menu: "/audio/menu.mp3",
  story: "/audio/story.mp3",
  investigate: "/audio/investigation.mp3",
  battle: "/audio/battle.mp3",
  debate: "/audio/debate.mp3",
  court: "/audio/court.mp3",
};

export function MusicPlayer() {
  const cue = useMusicStore((s) => s.cue);
  const muted = useMusicStore((s) => s.muted);
  const volume = useMusicStore((s) => s.volume);
  const armed = useMusicStore((s) => s.armed);
  const arm = useMusicStore((s) => s.arm);
  const ref = useRef<HTMLAudioElement | null>(null);
  const curCue = useRef<string | null>(null);

  // Autoplay policy: chỉ phát sau lần tương tác đầu tiên của người dùng.
  useEffect(() => {
    if (armed) return;
    const h = () => arm();
    window.addEventListener("pointerdown", h, { once: true });
    window.addEventListener("keydown", h, { once: true });
    return () => { window.removeEventListener("pointerdown", h); window.removeEventListener("keydown", h); };
  }, [armed, arm]);

  useEffect(() => {
    const a = ref.current; if (!a) return;
    const target = cue ? FILES[cue] : null;
    if (!target) { a.pause(); curCue.current = null; return; }
    if (curCue.current !== cue) {
      curCue.current = cue;
      a.src = target; a.loop = true; try { a.load(); } catch {}
    }
    a.volume = volume;
    if (muted || !armed) a.pause();
    else a.play().catch(() => {});   // bị chặn autoplay => bỏ qua, sẽ phát khi armed
  }, [cue, muted, volume, armed]);

  return <audio ref={ref} preload="none" aria-hidden />;
}
