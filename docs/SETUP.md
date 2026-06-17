# Hướng dẫn cài đặt & Cơ sở dữ liệu

## 1. Yêu cầu
- Node.js 18.18+ (khuyến nghị 20+)
- Tài khoản Supabase (miễn phí) — bạn đã có project.

## 2. Biến môi trường
```bash
cp .env.example .env.local
```
Điền từ Supabase Dashboard → **Project Settings → API**:
- `NEXT_PUBLIC_SUPABASE_URL` = Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon public key
- `SUPABASE_SERVICE_ROLE_KEY` = service_role key (CHỈ dùng phía server)
- `NEXT_PUBLIC_SITE_URL` = http://localhost:3000 (local) hoặc URL Vercel khi deploy

## 3. Áp dụng schema cơ sở dữ liệu
**Cách A — SQL Editor (đơn giản nhất):**
1. Mở Supabase → **SQL Editor → New query**.
2. Dán toàn bộ nội dung `supabase/migrations/0001_init.sql` → **Run**.

**Cách B — Supabase CLI:**
```bash
npm i -g supabase
supabase login
supabase link --project-ref <PROJECT_REF>
supabase db push        # áp dụng migrations/
```

Schema bao gồm các bảng: `profiles, scores, achievements, evidence, story_progress,
timeline_progress, factcheck_progress, debate_matches, debate_results`, view `leaderboard`,
trigger tự tạo profile + score khi đăng ký, **RLS + policies** đầy đủ, và bật **Realtime**
cho `scores`, `debate_matches`, `debate_results`.

## 4. Xác thực (Auth)
- Dùng **Magic Link (OTP qua email)** — bật sẵn trong Supabase.
- Supabase → **Authentication → URL Configuration**: thêm
  `http://localhost:3000/auth/callback` và `https://<your-vercel>.vercel.app/auth/callback`
  vào *Redirect URLs*.

## 5. Chạy
```bash
npm install
npm run dev
npm run typecheck   # kiểm tra kiểu (đã pass)
npm run build       # build production (đã pass)
```

## 6. Cho buổi thuyết trình 30–50 người
- Deploy lên Vercel (xem `DEPLOY.md`) để mọi người truy cập cùng URL.
- Bảng xếp hạng cập nhật realtime; lớp có thể thi đua trực tiếp.
- Nếu mạng phòng học yếu: game vẫn chơi được ngoại tuyến từng máy (điểm lưu cục bộ).
