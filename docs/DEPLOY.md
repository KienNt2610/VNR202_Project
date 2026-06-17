# Triển khai (Deployment)

## Vercel
1. Push repo lên GitHub.
2. Vercel → **Add New → Project** → import repo. Framework tự nhận **Next.js**.
3. **Environment Variables** — thêm:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` = `https://<your-app>.vercel.app`
4. **Deploy**.
5. Quay lại Supabase → **Authentication → URL Configuration** → thêm
   `https://<your-app>.vercel.app/auth/callback` vào Redirect URLs.

## Hiệu năng cho 30–50 người dùng đồng thời
- Supabase Free tier xử lý tốt 30–50 kết nối realtime cho lớp học.
- Bảng xếp hạng dùng polling 15s + realtime subscription (tự refetch khi `scores` đổi).
- Trang được tĩnh hóa (SSG) tối đa; chỉ API + auth callback chạy động.

## Lệnh build
```bash
npm run build && npm run start
```
