import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/providers";
import { Chrome } from "@/components/layout/Chrome";
import { MusicPlayer } from "@/components/audio/MusicPlayer";
import { MusicToggle } from "@/components/audio/MusicToggle";

export const metadata: Metadata = {
  title: "OPERATION TRUTH — Cuộc Chiến Giành Sự Thật",
  description: "Trò chơi giáo dục lịch sử: điều tra sự thật về Việt Nam – Campuchia 1975–1981. Nội dung dựa trên Giáo trình Lịch sử Đảng CSVN.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className="dark">
      <body className="min-h-screen antialiased">
        <Providers>
          <Chrome>{children}</Chrome>
          <MusicPlayer />
          <MusicToggle />
        </Providers>
      </body>
    </html>
  );
}
