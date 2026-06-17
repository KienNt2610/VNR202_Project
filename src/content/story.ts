// ============================================================
// OPERATION TRUTH — VISUAL NOVEL STORY
// All dialogue is grounded in textbook facts (GT tr.240–251).
// Characters speak in-world but assert only documented facts.
// ============================================================
import type { StoryChapter } from "@/types/game";

export const CHAPTERS: StoryChapter[] = [
  {
    id: "ch1",
    title: "Chương 1 — Nhiệm vụ",
    summary: "Năm 1980. Một nhà báo quốc tế nhận nhiệm vụ điều tra sự thật về Đông Dương 1975–1981.",
    startNode: "c1_n1",
    nodes: [
      { id: "c1_n1", speaker: "narrator", backgroundPrompt: "Semi-realistic 1980 international newsroom at night, teletype machines, scattered newspapers, desk lamp glow, cinematic documentary lighting.", text: "Hà Nội — Bangkok — Geneva. Năm 1980. Thế giới đang tranh cãi về những gì xảy ra ở Đông Dương. Bạn là Alex Morgan, phóng viên quốc tế, được giao nhiệm vụ: tìm ra SỰ THẬT.", next: "c1_n2" },
      { id: "c1_n2", speaker: "alex", characterOnScreen: "alex", text: "Báo chí phương Tây nói nhiều điều trái ngược nhau. Tôi cần chứng cứ — không phải tin đồn. Tôi sẽ bắt đầu từ biên giới Tây Nam.", next: "c1_n3" },
      { id: "c1_n3", speaker: "vn_official", characterOnScreen: "vn_official", text: "Chào anh Morgan. Nếu anh muốn hiểu vì sao xảy ra chiến tranh biên giới, hãy bắt đầu từ tháng 4/1975 — khi tập đoàn Pôn Pốt bắt đầu thi hành chính sách diệt chủng và chống Việt Nam.", choices: [
        { text: "Kể cho tôi về biên giới Tây Nam.", next: "c1_n4", score: { investigation: 5 } },
        { text: "Vì sao tôi nên tin lời ông?", next: "c1_n4b", relationship: { characterId: "vn_official", delta: -1 } }
      ] },
      { id: "c1_n4b", speaker: "vn_official", characterOnScreen: "vn_official", text: "Tôi không yêu cầu anh tin. Tôi yêu cầu anh kiểm chứng. Mọi điều tôi nói đều có trong hồ sơ.", next: "c1_n4" },
      { id: "c1_n4", speaker: "vn_official", characterOnScreen: "vn_official", text: "Ngày 3/5/1975, quân Pôn Pốt đổ bộ chiếm các đảo Thổ Chu, Phú Quốc, rồi tiến hành hàng ngàn vụ tấn công lấn chiếm, giết hại nhân dân Việt Nam trên toàn tuyến biên giới Tây Nam.", unlocksEvidence: "e_thochu", next: "c1_n5" },
      { id: "c1_n5", speaker: "narrator", text: "[Chứng cứ mới đã được thêm vào Bảng Chứng cứ: \"Đổ bộ chiếm Thổ Chu – Phú Quốc\".]", next: "c1_n6" },
      { id: "c1_n6", speaker: "alex", characterOnScreen: "alex", text: "Vậy còn các nỗ lực hòa bình? Người ta nói Việt Nam chỉ muốn chiến tranh.", next: "c1_n7" },
      { id: "c1_n7", speaker: "vn_official", characterOnScreen: "vn_official", text: "Ngược lại. Đảng và Chính phủ Việt Nam đã nhiều lần đề nghị đàm phán ở bất cứ cấp nào, thời gian nào — nhưng tập đoàn Pôn Pốt đều từ chối.", unlocksEvidence: "e_negotiation_offers", next: "c1_n8" },
      { id: "c1_n8", speaker: "narrator", text: "Hồ sơ đầu tiên đã mở. Nhưng sự thật còn nằm ở Campuchia, ở Liên hợp quốc, và trong những trang báo quốc tế. Hành trình điều tra mới chỉ bắt đầu.", end: true }
    ]
  },
  {
    id: "ch2",
    title: "Chương 2 — Biên giới và Diệt chủng",
    summary: "Cuộc tổng tiến công cuối 1978 và sự thật về chế độ diệt chủng Pôn Pốt.",
    startNode: "c2_n1",
    nodes: [
      { id: "c2_n1", speaker: "border_officer", characterOnScreen: "border_officer", backgroundPrompt: "Semi-realistic 1978 Vietnam southwest border outpost at dusk, watchtower silhouette, documentary cinematic lighting, muted earthy tones.", text: "Cuối tháng 12/1978, chúng huy động tổng lực tiến công xâm lược quy mô lớn trên toàn tuyến biên giới Tây Nam, hòng nhanh chóng tiến sâu vào nội địa nước ta.", unlocksEvidence: "e_tongtiencong_1278", next: "c2_n2" },
      { id: "c2_n2", speaker: "alex", characterOnScreen: "alex", text: "Một cuộc xâm lược quy mô lớn... Vậy Việt Nam đã phản ứng thế nào?", choices: [
        { text: "Tự vệ là chính đáng.", next: "c2_n3", score: { diplomacy: 5 } },
        { text: "Liệu đây có phải cái cớ?", next: "c2_n3b" }
      ] },
      { id: "c2_n3b", speaker: "border_officer", characterOnScreen: "border_officer", text: "Cái cớ ư? Hãy đến Campuchia mà nghe những người sống sót. Rồi anh sẽ hiểu.", next: "c2_n3" },
      { id: "c2_n3", speaker: "border_officer", characterOnScreen: "border_officer", text: "Để bảo vệ độc lập và chủ quyền Tổ quốc, quân và dân ta đã kiên quyết tiến công đánh đuổi bọn xâm lược ra khỏi bờ cõi.", unlocksEvidence: "e_border_attacks", next: "c2_n4" },
      { id: "c2_n4", speaker: "khmer_survivor", characterOnScreen: "khmer_survivor", backgroundPrompt: "Semi-realistic 1979 Cambodia countryside, somber documentary tone, muted light, historically respectful, no graphic content.", text: "Từ năm 1975, chế độ Pôn Pốt đã thi hành chính sách diệt chủng đối với chính nhân dân chúng tôi. Chúng tôi đã chờ đợi được giải phóng.", unlocksEvidence: "e_dietchung_testimony", next: "c2_n5" },
      { id: "c2_n5", speaker: "narrator", text: "Thể theo yêu cầu của Mặt trận đoàn kết dân tộc cứu nước Campuchia, từ ngày 26/12/1978 quân tình nguyện Việt Nam phối hợp tổng tiến công; đến 7/1/1979 giải phóng Phnôm Pênh, đánh đổ chế độ diệt chủng.", unlocksEvidence: "e_phnompenh_liberation", next: "c2_n6" },
      { id: "c2_n6", speaker: "khmer_survivor", characterOnScreen: "khmer_survivor", text: "Ngày 7 tháng 1 năm 1979 — chúng tôi gọi đó là ngày hồi sinh.", end: true }
    ]
  },
  {
    id: "ch3",
    title: "Chương 3 — Pháp lý và Cô lập",
    summary: "Điều 51 Hiến chương LHQ, Hiệp ước 18/2/1979 và chính sách cấm vận, bao vây.",
    startNode: "c3_n1",
    nodes: [
      { id: "c3_n1", speaker: "un_diplomat", characterOnScreen: "un_diplomat", backgroundPrompt: "Semi-realistic 1980 United Nations assembly hall interior, neutral cinematic lighting, period accurate.", text: "Ngày 18/2/1979, Việt Nam và Campuchia ký Hiệp ước hòa bình, hữu nghị và hợp tác. Theo Hiệp ước, quân đội Việt Nam có mặt ở Campuchia để giúp bạn bảo vệ độc lập và hồi sinh đất nước.", unlocksEvidence: "e_treaty_1979", next: "c3_n2" },
      { id: "c3_n2", speaker: "un_diplomat", characterOnScreen: "un_diplomat", text: "Về mặt pháp lý, hành động của Việt Nam xuất phát từ nhu cầu tự vệ chính đáng — được ghi nhận trong Điều 51 Hiến chương Liên hợp quốc.", unlocksEvidence: "e_article51", next: "c3_n3" },
      { id: "c3_n3", speaker: "alex", characterOnScreen: "alex", text: "Nhưng tại sao Việt Nam lại bị cô lập và cấm vận?", choices: [
        { text: "Do bối cảnh quốc tế phức tạp.", next: "c3_n4", score: { diplomacy: 5 } },
        { text: "Do nội bộ Việt Nam yếu kém.", next: "c3_n4b" }
      ] },
      { id: "c3_n4b", speaker: "un_diplomat", characterOnScreen: "un_diplomat", text: "Có cả nguyên nhân chủ quan lẫn khách quan. Nhưng đừng quên yếu tố bên ngoài.", next: "c3_n4" },
      { id: "c3_n4", speaker: "un_diplomat", characterOnScreen: "un_diplomat", text: "Khó khăn của Việt Nam có nguồn gốc từ nền kinh tế thấp kém, thiên tai, chiến tranh biên giới, và chính sách cấm vận, bao vây, cô lập của Mỹ và các thế lực thù địch.", unlocksEvidence: "e_embargo", next: "c3_n5" },
      { id: "c3_n5", speaker: "narrator", text: "Cùng lúc đó, ngày 17/2/1979, Trung Quốc huy động hơn 60 vạn quân tấn công toàn tuyến biên giới phía Bắc. Việt Nam phải đồng thời bảo vệ cả hai đầu Tổ quốc.", unlocksEvidence: "e_north_border_war", next: "c3_n6" },
      { id: "c3_n6", speaker: "alex", characterOnScreen: "alex", text: "Giờ thì tôi đã có đủ chứng cứ. Đã đến lúc trình bày sự thật trước Phiên tòa Lịch sử.", end: true }
    ]
  }
];

export const chapterById = (id: string) => CHAPTERS.find((c) => c.id === id);
