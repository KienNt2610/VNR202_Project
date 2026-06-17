"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Renders the first candidate image that loads (png/jpg → svg fallback). */
export function SmartImg({
  candidates, alt, className, cover = false,
}: { candidates: string[]; alt: string; className?: string; cover?: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => setI(0), [candidates.join("|")]);
  if (!candidates.length) return null;
  const src = candidates[Math.min(i, candidates.length - 1)];
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setI((n) => (n < candidates.length - 1 ? n + 1 : n))}
      className={cn(cover ? "h-full w-full object-cover" : "h-full w-auto", className)}
    />
  );
}
