# Cấu trúc Chiến dịch (Campaign tuyến tính)

Game là **một cốt truyện liền mạch** đi dọc dòng thời gian 1975–1981. Mỗi *chặng (act)* gồm:
**đoạn kể mở màn (intro) → minigame → đoạn kể kết (outro)**. Hoàn thành chặng này mới mở khóa chặng sau.

Dữ liệu: `src/content/campaign.ts`. Tiến trình: `src/store/gameStore.ts`.

| # | Chặng | Mốc | Minigame | Cảnh nền |
|---|-------|-----|----------|----------|
| 1 | Nhiệm vụ | 1980 | Cốt truyện | Tòa soạn (newsroom) |
| 2 | Mầm mống xung đột | 1975 | Điều tra | Biên giới Tây Nam (border) |
| 3 | Thật hay giả? | 1977–78 | Kiểm chứng | Tòa soạn (newsroom) |
| 4 | Đỉnh điểm xâm lược | cuối 1978 | Điều tra | Biên giới Tây Nam (border) |
| 5 | Giải cứu Campuchia | 12/78–1/79 | Điều tra | Phnôm Pênh (phnompenh) |
| 6 | Hai đầu Tổ quốc | 2–3/1979 | Điều tra | Biên giới phía Bắc (north_border) |
| 7 | Cơ sở pháp lý | 1979 | Điều tra | Liên hợp quốc (un) |
| 8 | Đối chất | 1980 | Tranh biện | Diễn đàn quốc tế (un) |
| 9 | Phiên tòa Lịch sử | Kết | Phiên tòa | Phiên tòa (court) |

> Chặng “Ráp nối dòng thời gian” đã được gỡ bỏ theo yêu cầu. Sau chặng 9 (phá đảo) → mở khóa **Speedrun (New Game+)**.

## Mỹ thuật
Toàn bộ cảnh nền + chân dung nhân vật theo **phong cách ký họa đơn sắc** (mực cam–đỏ trên nền giấy ngà),
sinh tự động bằng SVG: `public/backgrounds/*.svg`, `public/characters/*.svg`. Mỗi cảnh nền khớp diễn biến từng chặng.
Muốn dùng tranh AI thật: đặt file PNG cùng tên vào thư mục tương ứng (prompt trong `src/content/imagePrompts.json`).

## Luồng kỹ thuật
- `/` → **Main menu** (toàn màn hình, nền art, hoa văn góc).
- `/play` → **Bản đồ hành trình** (9 chặng khóa tuần tự).
- `/play/act/[actId]` → **Act runner**: `intro → minigame → outro → complete`.
- Stage components: `BeatPlayer, InvestigationStage, FactCheckStage, DebateStage, CourtStage`
  (TimelineStage còn trong mã nhưng không dùng trong chiến dịch).
