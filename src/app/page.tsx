"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { APP_NAME, APP_SUBTITLE } from "@/lib/constants";
import { CAMPAIGN } from "@/content/campaign";
import { useGameStore } from "@/store/gameStore";
import { Ornament } from "@/components/game/Ornament";
import { SmartImg } from "@/components/game/SmartImg";
import { bgCandidates } from "@/lib/assets";
import { useMusicCue } from "@/hooks/useMusicCue";

export default function MenuPage() {
  const router = useRouter();
  const completed = useGameStore((s) => s.completedActs);
  const reset = useGameStore((s) => s.reset);
  const started = completed.length > 0;
  const currentIndex = CAMPAIGN.findIndex((a) => !completed.includes(a.id));
  const current = currentIndex === -1 ? CAMPAIGN[CAMPAIGN.length - 1] : CAMPAIGN[currentIndex];
  const [bye, setBye] = useState(false);
  useMusicCue("menu");

  const items: { label: string; onClick: () => void }[] = [
    { label: started ? "TIẾP TỤC" : "BẮT ĐẦU", onClick: () => router.push(`/play/act/${current.id}`) },
    { label: "CHƠI MỚI", onClick: () => { if (!started || confirm("Bắt đầu lại từ đầu? Toàn bộ tiến trình (điểm, chứng cứ, chặng) sẽ bị xóa.")) { reset(); router.push(`/play/act/${CAMPAIGN[0].id}`); } } },
    { label: "HÀNH TRÌNH", onClick: () => router.push("/play") },
    { label: "GIỚI THIỆU", onClick: () => router.push("/about") },
    { label: "THƯ VIỆN CG", onClick: () => router.push("/gallery") },
    { label: "THOÁT", onClick: () => { setBye(true); setTimeout(() => { try { window.close(); } catch {} }, 200); } },
  ];

  return (
    <div className="fixed inset-0 select-none overflow-hidden bg-black">
      {/* background image (user art → svg fallback) */}
      <div className="absolute inset-0">
        <SmartImg candidates={bgCandidates("menu")} alt="menu" cover />
      </div>
      {/* readability scrims */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(8,6,4,0.78) 0%, rgba(8,6,4,0.35) 40%, rgba(8,6,4,0) 70%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(8,6,4,0.5) 0%, rgba(8,6,4,0) 35%)" }} />

      {/* decorative frame */}
      <div className="pointer-events-none absolute inset-3 rounded-md border-2 border-[#f3e4cf]/40" />
      <Ornament className="pointer-events-none absolute left-3 top-3 h-16 w-16 text-[#f3e4cf]/70" />
      <Ornament className="pointer-events-none absolute right-3 top-3 h-16 w-16 -scale-x-100 text-[#f3e4cf]/70" />
      <Ornament className="pointer-events-none absolute bottom-3 left-3 h-16 w-16 -scale-y-100 text-[#f3e4cf]/70" />
      <Ornament className="pointer-events-none absolute bottom-3 right-3 h-16 w-16 -scale-100 text-[#f3e4cf]/70" />

      <div className="absolute right-8 top-10 max-w-xs text-right sm:right-16">
        <h1 className="font-serif text-2xl font-extrabold tracking-widest text-[#ffd98f] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] sm:text-3xl">{APP_NAME}</h1>
        <p className="font-serif text-base text-[#fbeede] drop-shadow-[0_2px_3px_rgba(0,0,0,0.8)] sm:text-lg">{APP_SUBTITLE}</p>
      </div>

      <nav className="absolute left-8 top-1/2 -translate-y-1/2 sm:left-20">
        <ul className="space-y-3">
          {items.map((it, i) => (
            <motion.li key={it.label} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }}>
              <button onClick={it.onClick}
                className="group flex items-center gap-3 font-serif text-2xl font-extrabold tracking-wide text-[#fbeede] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] transition sm:text-4xl">
                <span className="inline-block h-1 w-0 bg-[#ffd98f] transition-all duration-200 group-hover:w-9" />
                <span className="transition-transform group-hover:translate-x-1 group-hover:text-[#ffd98f]">{it.label}</span>
              </button>
            </motion.li>
          ))}
        </ul>
        {started && (
          <p className="mt-6 max-w-xs font-serif text-sm font-semibold text-[#fbeede]/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
            Tiến trình: {completed.length}/{CAMPAIGN.length} chặng — đang ở “{current.title}”.
          </p>
        )}
      </nav>

      {bye && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/85">
          <div className="text-center">
            <p className="font-serif text-2xl text-[#fbeede]">Cảm ơn bạn đã điều tra sự thật.</p>
            <p className="mt-2 text-sm text-foreground/70">Bạn có thể đóng tab này, hoặc</p>
            <Link href="/" onClick={() => setBye(false)} className="mt-2 inline-block text-primary underline">quay lại menu</Link>
          </div>
        </div>
      )}
    </div>
  );
}
