"use client";
import Link from "next/link";
import { APP_NAME, APP_SUBTITLE } from "@/lib/constants";
import { Trophy, Award, FileSearch, Home, Map } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="container flex h-14 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <FileSearch className="h-5 w-5 text-primary" />
          <div className="leading-none">
            <div className="font-mono text-sm font-extrabold tracking-widest text-primary">{APP_NAME}</div>
            <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{APP_SUBTITLE}</div>
          </div>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/" className="flex items-center gap-1 rounded px-3 py-1.5 hover:bg-secondary"><Home className="h-4 w-4" /><span className="hidden sm:inline">Trang chủ</span></Link>
          <Link href="/play" className="flex items-center gap-1 rounded px-3 py-1.5 hover:bg-secondary"><Map className="h-4 w-4" /><span className="hidden sm:inline">Chiến dịch</span></Link>
          <Link href="/leaderboard" className="flex items-center gap-1 rounded px-3 py-1.5 hover:bg-secondary"><Trophy className="h-4 w-4" /><span className="hidden sm:inline">Xếp hạng</span></Link>
          <Link href="/achievements" className="flex items-center gap-1 rounded px-3 py-1.5 hover:bg-secondary"><Award className="h-4 w-4" /><span className="hidden sm:inline">Thành tích</span></Link>
        </nav>
      </div>
    </header>
  );
}
