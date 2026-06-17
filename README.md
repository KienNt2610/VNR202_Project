# OPERATION TRUTH — Cuộc Chiến Giành Sự Thật

Trò chơi giáo dục lịch sử dạng **chiến dịch điều tra tuyến tính** (Visual Novel + Điều tra + Tranh biện)
về giai đoạn **Việt Nam 1975–1981**: nạn diệt chủng Pôn Pốt (Khmer Đỏ), chiến tranh bảo vệ biên giới
Tây Nam và phía Bắc, chính sách cấm vận – bao vây – cô lập.

> **Nguồn lịch sử:** Toàn bộ nội dung trích **nghiêm ngặt** từ *Giáo trình Lịch sử Đảng Cộng sản Việt Nam*
> (Bộ GD&ĐT), **trang 240–251**. Không hư cấu lịch sử; chỗ thiếu dữ liệu đánh dấu `[TODO]`.

## Cách chơi — MỘT cốt truyện liền mạch
Người chơi là nhà báo Alex Morgan (1980), đi qua **10 chặng** dọc dòng thời gian 1975→1981.
Mỗi chặng = đoạn kể chuyển cảnh → một minigame → đoạn kể kết, và **mở khóa tuần tự** qua
**Bản đồ hành trình** (`/play`). Các minigame (Cốt truyện, Điều tra, Kiểm chứng, Dòng thời gian,
Tranh biện, Phiên tòa) được xâu chuỗi thành một mạch duy nhất. Phá đảo sẽ mở khóa **Speedrun (New Game+)**.
Chi tiết: [`docs/CAMPAIGN.md`](docs/CAMPAIGN.md).

Điểm số: **Lịch sử + Điều tra + Ngoại giao = Tổng**. Bảng xếp hạng realtime, 6 thành tích.

## Công nghệ
Next.js 15 (App Router) · TypeScript · TailwindCSS · shadcn-style UI · Framer Motion ·
Supabase (PostgreSQL + Realtime + Auth) · React Query · Zustand · @dnd-kit · Vercel.

## Chạy thử nhanh (local, không cần backend)
```bash
npm install
npm run dev      # http://localhost:3000
```
Game chơi được hoàn toàn ngoại tuyến (tiến trình lưu cục bộ qua Zustand persist).

## Bật Supabase (đăng nhập + bảng xếp hạng realtime + PvP)
1. Tạo project tại https://supabase.com
2. Copy `.env.example` → `.env.local` và điền 3 khóa Supabase.
3. Dán `supabase/migrations/0001_init.sql` vào SQL Editor → Run.
4. `npm run dev`.

Tài liệu: [`docs/SETUP.md`](docs/SETUP.md) · [`docs/DEPLOY.md`](docs/DEPLOY.md) ·
[`docs/CAMPAIGN.md`](docs/CAMPAIGN.md) · [`docs/CONTENT_SOURCES.md`](docs/CONTENT_SOURCES.md) ·
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Kiểm thử (đã pass)
```bash
npm run typecheck   # OK
npm run build       # OK — toàn bộ route biên dịch thành công
```

## Asset (ảnh & âm thanh)
Prompt ảnh AI: `src/content/imagePrompts.json`. Kế hoạch âm thanh: `src/content/audioPlan.json`.
Game hiển thị đẹp khi chưa có ảnh (nền gradient “hồ sơ mật”).
