"use client";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import type { Evidence } from "@/types/game";
import { cn } from "@/lib/utils";

const typeLabel: Record<Evidence["type"], string> = {
  testimony: "Lời chứng", document: "Tài liệu", newspaper: "Báo chí",
  map: "Bản đồ", photo: "Ảnh", treaty: "Hiệp ước",
};

export function EvidenceCard({ evidence, owned = true, selected, onClick }: {
  evidence: Evidence; owned?: boolean; selected?: boolean; onClick?: () => void;
}) {
  return (
    <motion.button whileHover={{ scale: owned ? 1.02 : 1 }} whileTap={{ scale: 0.98 }} onClick={onClick}
      disabled={!owned}
      className={cn(
        "paper relative w-full rounded-md border-2 p-4 text-left transition",
        selected ? "border-accent ring-2 ring-accent" : "border-folder/60",
        !owned && "cursor-not-allowed opacity-40 grayscale",
      )}>
      <div className="mb-1 flex items-center justify-between">
        <Badge variant="classified">{typeLabel[evidence.type]}</Badge>
        <span className="font-mono text-[10px] text-stamp">{evidence.source}</span>
      </div>
      <h4 className="font-serif font-bold text-ink">{evidence.title}</h4>
      <p className="mt-1 text-sm text-ink/80">{evidence.summary}</p>
    </motion.button>
  );
}
