"use client";
import { useMusicStore } from "@/store/musicStore";
import { Volume2, VolumeX, Music } from "lucide-react";

export function MusicToggle() {
  const muted = useMusicStore((s) => s.muted);
  const volume = useMusicStore((s) => s.volume);
  const armed = useMusicStore((s) => s.armed);
  const toggleMute = useMusicStore((s) => s.toggleMute);
  const setVolume = useMusicStore((s) => s.setVolume);
  const arm = useMusicStore((s) => s.arm);

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1.5 shadow-lg backdrop-blur">
      <button onClick={() => { arm(); toggleMute(); }} title={muted ? "Bật nhạc" : "Tắt nhạc"}
        className="text-foreground/80 transition hover:text-primary">
        {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>
      <input type="range" min={0} max={1} step={0.05} value={volume}
        onChange={(e) => { arm(); setVolume(Number(e.target.value)); }}
        className="h-1 w-20 cursor-pointer accent-primary" aria-label="Âm lượng nhạc" />
      {!armed && <span className="hidden items-center gap-1 text-[10px] text-muted-foreground sm:flex"><Music className="h-3 w-3" />nhấn để bật</span>}
    </div>
  );
}
