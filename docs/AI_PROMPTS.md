# BẢNG PROMPT TẠO ẢNH AI — OPERATION TRUTH

Tạo ảnh ở app khác (Midjourney / DALL·E / Bing Image Creator / Leonardo / Stable Diffusion)
rồi **đặt đúng tên file** vào thư mục tương ứng — game tự dùng (ưu tiên ảnh bạn thả vào, không cần sửa code).

- Nhân vật → `public/characters/`  · phong cách **CHIBI dễ thương**, nền **trong suốt (PNG)**, dọc ~3:4
- Cảnh nền → `public/backgrounds/` · phong cách **TẢ THỰC (ảnh tư liệu)**, ngang **16:9**, để **.jpg**

> Mẹo: dán cả "NEGATIVE" vào ô negative prompt (nếu app hỗ trợ). Midjourney dùng `--ar 3:4` / `--ar 16:9`.
> Ảnh nền tả thực: nên dùng ảnh AI, hoặc ảnh **public-domain/có giấy phép** (vd Wikimedia Commons). Tránh ảnh báo chí có bản quyền.

---

## A. NHÂN VẬT (chibi, full-body, nền trong suốt, 3:4)

STYLE chung (thêm vào mọi prompt nhân vật):
`cute chibi cartoon, full body, big head small body, bold clean outline, soft cel shading, friendly, wholesome, plain transparent background, centered, --ar 3:4`
NEGATIVE chung: `realistic, photo, gore, weapon pointing at viewer, text, watermark, extra limbs, deformed hands, modern gadgets, smartphone`

### 1) `alex.png` — Nhà báo Alex Morgan (nhân vật người chơi)
**Mô tả:** Phóng viên quốc tế năm 1980, thân thiện, năng động.
**PROMPT:** `cute chibi cartoon full body, friendly international press journalist 1980, short brown hair, beige trench coat, vintage film camera hanging on neck, small notebook in hand, warm smile, big head small body, bold outline, soft cel shading, transparent background --ar 3:4`

### 2) `vn_official.png` — Cán bộ ngoại giao Việt Nam
**Mô tả:** Trình bày lập trường chính nghĩa, điềm đạm.
**PROMPT:** `cute chibi cartoon full body, calm friendly Vietnamese diplomat 1979, neat dark suit, white shirt, tidy black hair, gentle confident expression, big head small body, bold outline, soft cel shading, transparent background --ar 3:4`

### 3) `border_officer.png` — Bộ đội biên phòng (giống ảnh mẫu bạn gửi)
**Mô tả:** Chiến sĩ trẻ Việt Nam, quân phục xanh, nón cối/mũ sắt gắn sao đỏ.
**PROMPT:** `cute chibi cartoon full body, friendly young Vietnamese soldier 1979, green army uniform, green pith helmet with small red star, brown boots, holding helmet in both hands, cheerful kind face, big head small body, bold outline, soft cel shading, transparent background --ar 3:4`

### 4) `khmer_survivor.png` — Người dân Campuchia
**Mô tả:** Người sống sót sau chế độ diệt chủng, hiền hậu, hy vọng. (Tôn trọng, không nội dung bi thương nặng.)
**PROMPT:** `cute chibi cartoon full body, gentle Cambodian villager 1979, plain dark shirt, checkered krama scarf around neck, hopeful soft smile, big head small body, bold outline, soft cel shading, transparent background --ar 3:4`

### 5) `un_diplomat.png` — Nhà ngoại giao Liên hợp quốc
**Mô tả:** Quan sát viên quốc tế, lịch sự, đeo kính.
**PROMPT:** `cute chibi cartoon full body, friendly UN diplomat 1980, light grey suit, glasses, tie, neat greying hair, polite expression, big head small body, bold outline, soft cel shading, transparent background --ar 3:4`

---

## B. CẢNH NỀN (tả thực / ảnh tư liệu, 16:9)

STYLE chung: `photorealistic, historical documentary photograph, late 1970s, 35mm film grain, cinematic natural light, period accurate, highly detailed, --ar 16:9`
NEGATIVE chung: `cartoon, anime, illustration, modern cars, smartphones, plastic, neon signs, text, watermark, people in modern clothes`

### `menu.jpg` — Màn hình chính
**Mô tả:** Nền tiêu đề: hoàng hôn ấm trên sông, đèn lồng/đèn hoa đăng thả trôi, núi xa.
**PROMPT:** `photorealistic warm golden-hour sunset over a calm river, floating paper lanterns drifting, distant misty mountains, Southeast Asian atmosphere, cinematic, film grain --ar 16:9`

### `newsroom.jpg` — Tòa soạn (chặng 1 & 3)
**PROMPT:** `photorealistic 1980 international newsroom at night, rows of typewriters, stacks of newspapers, teletype machines, warm desk lamps, busy press office, 35mm film grain --ar 16:9`

### `border.jpg` — Biên giới Tây Nam (chặng 2 & 4)
**PROMPT:** `photorealistic 1978 Vietnam southwest border at dusk, dry rice fields and treeline, wooden watchtower, hazy sky, tense quiet documentary atmosphere, film grain --ar 16:9`

### `phnompenh.jpg` — Phnôm Pênh (chặng 5)
**Mô tả:** Thủ đô Campuchia rạng sáng 7/1/1979, không khí hồi sinh. (Không cảnh bạo lực.)
**PROMPT:** `photorealistic January 1979 Phnom Penh at dawn, wide empty boulevards, palm trees, quiet liberation atmosphere, black-and-white documentary, film grain --ar 16:9`

### `north_border.jpg` — Biên giới phía Bắc (chặng 6)
**PROMPT:** `photorealistic 1979 northern Vietnam mountainous border, rugged misty ridges, cold morning light, terraced slopes, documentary photo, film grain --ar 16:9`

### `un.jpg` — Liên hợp quốc (chặng 7 & 8)
**PROMPT:** `photorealistic 1980 United Nations general assembly hall interior, curved rows of delegate desks, large podium, neutral institutional lighting, wide shot, film grain --ar 16:9`

### `court.jpg` — Phiên tòa Lịch sử (chặng 9)
**PROMPT:** `photorealistic solemn classical courtroom hall, tall stone columns, dramatic overhead light beam, scales of justice silhouette, muted warm tones, cinematic, film grain --ar 16:9`

---

## C. (Tùy chọn) Ảnh chứng cứ — `public/evidence/`
Nếu muốn thay ảnh thẻ chứng cứ (hiện dùng SVG), tạo theo phong cách **tài liệu mật cũ**:
`photorealistic aged declassified document / map / photograph, 1970s, typewriter text, paper texture, red stamp, top-down scan --ar 4:3`
Tên file gợi ý: `e_thochu`, `e_treaty_1979`, `e_article51`, `e_embargo` … (xem danh sách trong `src/content/history.ts`).

---

### Quy trình nhanh
1. Tạo ảnh theo prompt ở trên.
2. (Nhân vật) xóa nền → xuất PNG trong suốt. (Nền) xuất JPG 16:9.
3. Đặt đúng tên vào `public/characters/` hoặc `public/backgrounds/`.
4. Lưu, tải lại trang — game tự dùng ảnh mới.

---

## D. CẢNH CHUYỂN CẢNH (cutscene di chuyển giữa các chặng) — tả thực, 16:9
Đặt vào `public/backgrounds/`. Hiện có SVG tạm; thay bằng ảnh thật theo prompt:

### `travel_plane.jpg` — Bay tới Đông Dương / tới LHQ
`photorealistic view from an airplane window at sunset, wing visible, orange clouds below, 1980, film grain, no text --ar 16:9`

### `travel_road.jpg` — Xe jeep ra tuyến đầu / ngược ra Bắc
`photorealistic 1979 military jeep on a dusty countryside dirt road at dusk, rice fields and hills, documentary film grain, period accurate, no modern vehicles, no text --ar 16:9`

### `travel_river.jpg` — Vượt sông sang Campuchia
`photorealistic small wooden boat crossing a wide river at golden hour toward misty mountains, Southeast Asia 1979, soldiers silhouettes, documentary film grain, no text --ar 16:9`
