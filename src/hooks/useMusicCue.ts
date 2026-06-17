"use client";
import { useEffect } from "react";
import { useMusicStore } from "@/store/musicStore";
/** Đặt nhạc nền theo ngữ cảnh màn hình hiện tại. */
export function useMusicCue(cue: string | null) {
  const setCue = useMusicStore((s) => s.setCue);
  useEffect(() => { setCue(cue); }, [cue, setCue]);
}
