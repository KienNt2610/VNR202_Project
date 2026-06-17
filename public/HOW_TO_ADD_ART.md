# Cách thay ảnh nhân vật & cảnh nền (không cần sửa code)

Game tự **ưu tiên ảnh bạn thả vào**: nếu có file PNG/JPG đúng tên → dùng ngay;
không có thì dùng ảnh SVG dự phòng. Thứ tự thử: `.png → .jpg → .jpeg → .webp → .svg`.

## Nhân vật  → thư mục `public/characters/`
Phong cách đề xuất: **CHIBI dễ thương**, full-body, nền **trong suốt** (transparent PNG), dọc 3:4.

| File | Nhân vật |
|------|----------|
| `alex.png` | Nhà báo Alex Morgan |
| `vn_official.png` | Cán bộ ngoại giao Việt Nam |
| `border_officer.png` | Bộ đội biên phòng |
| `khmer_survivor.png` | Người dân Campuchia |
| `un_diplomat.png` | Nhà ngoại giao LHQ |

## Cảnh nền  → thư mục `public/backgrounds/`
Phong cách đề xuất: **TẢ THỰC** (ảnh tư liệu), ngang 16:9.

| File | Cảnh (chặng) |
|------|--------------|
| `menu.jpg` | Màn hình chính |
| `newsroom.jpg` | Tòa soạn (chặng 1, 3) |
| `border.jpg` | Biên giới Tây Nam (chặng 2, 4) |
| `phnompenh.jpg` | Phnôm Pênh (chặng 5) |
| `north_border.jpg` | Biên giới phía Bắc (chặng 6) |
| `un.jpg` | Liên hợp quốc (chặng 7, 8) |
| `court.jpg` | Phiên tòa (chặng 9) |

## Lấy ảnh ở đâu?
- **Nhân vật chibi:** tạo bằng AI (Bing Image Creator/DALL·E, Midjourney…) theo prompt trong `src/content/imagePrompts.json`. Nhớ chọn nền trong suốt hoặc xóa nền.
- **Cảnh nền tả thực:** tạo bằng AI photorealistic theo prompt, **hoặc** dùng ảnh **public-domain/có giấy phép** (vd Wikimedia Commons). Tránh ảnh báo chí có bản quyền.

Thả file vào đúng thư mục, lưu, tải lại trang là thấy.
