"use client";
import { usePathname } from "next/navigation";
import { SiteHeader } from "./SiteHeader";

export function Chrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const bare = path === "/";        // main menu is full-screen, no chrome
  if (bare) return <>{children}</>;
  return (
    <>
      <SiteHeader />
      <main className="container py-6">{children}</main>
      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        Nội dung lịch sử trích từ Giáo trình Lịch sử Đảng Cộng sản Việt Nam (tr.240–251) · Sản phẩm phục vụ học tập VNR202
      </footer>
    </>
  );
}
