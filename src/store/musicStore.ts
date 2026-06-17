"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface MusicState {
  cue: string | null;          // 'menu' | 'story' | 'investigate' | 'battle' | 'debate' | 'court'
  muted: boolean;
  volume: number;              // 0..1
  armed: boolean;              // bật sau lần tương tác đầu (chính sách autoplay)
  setCue: (c: string | null) => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
  arm: () => void;
}

export const useMusicStore = create<MusicState>()(
  persist(
    (set) => ({
      cue: null, muted: false, volume: 0.5, armed: false,
      setCue: (cue) => set({ cue }),
      toggleMute: () => set((s) => ({ muted: !s.muted })),
      setVolume: (volume) => set({ volume }),
      arm: () => set({ armed: true }),
    }),
    { name: "operation-truth-music", partialize: (s) => ({ muted: s.muted, volume: s.volume }) },
  ),
);
