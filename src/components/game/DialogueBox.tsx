"use client";
import { motion } from "framer-motion";
import { characterById } from "@/content/history";

export function DialogueBox({ speaker, text }: { speaker?: string; text: string }) {
  const ch = speaker ? characterById(speaker) : undefined;
  const name = ch?.name ?? (speaker === "narrator" ? "" : speaker ?? "");
  return (
    <motion.div initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.25 }}
      className="dossier relative w-full rounded-lg border border-border p-5 font-serif text-lg leading-relaxed shadow-xl">
      {name && (
        <div className="absolute -top-3 left-4 rounded bg-accent px-3 py-0.5 text-sm font-bold uppercase tracking-wide text-accent-foreground">
          {name}
        </div>
      )}
      <p className="mt-1">{text}</p>
    </motion.div>
  );
}
