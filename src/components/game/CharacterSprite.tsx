"use client";
import { motion } from "framer-motion";
import { SmartImg } from "@/components/game/SmartImg";
import { charCandidates } from "@/lib/assets";
import { cn } from "@/lib/utils";

export function CharacterSprite({ id, active = true, side = "center" }: { id?: string; active?: boolean; side?: "left" | "center" | "right" }) {
  const cands = charCandidates(id);
  if (!cands.length) return null;
  return (
    <motion.div
      key={id}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: active ? 1 : 0.55, y: 0, filter: active ? "none" : "brightness(0.6)" }}
      transition={{ duration: 0.3 }}
      className={cn(
        "pointer-events-none absolute bottom-0 z-10 h-[80%]",
        side === "left" && "left-2 sm:left-12",
        side === "center" && "left-1/2 -translate-x-1/2",
        side === "right" && "right-2 sm:right-12",
      )}>
      <SmartImg candidates={cands} alt={id ?? "character"} className="drop-shadow-2xl" />
    </motion.div>
  );
}
