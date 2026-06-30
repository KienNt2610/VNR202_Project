// ============================================================
// OPERATION TRUTH — HISTORICAL CONTENT
// ------------------------------------------------------------
// ALL content below is sourced strictly from:
//   "Giáo trình Lịch sử Đảng Cộng sản Việt Nam"
//   (Bộ Giáo dục và Đào tạo) — trang 240–251.
// Citations use the form  [GT tr.XXX]  = Giáo trình, trang XXX.
// Nội dung lịch sử KHÔNG được hư cấu ngoài giáo trình.
// Mọi chỗ thiếu dữ liệu được đánh dấu rõ ràng bằng "[TODO]".
// ============================================================

import type {
  HistoricalFact, TimelineEvent, Character, Evidence,
  InvestigationLocation, QuizQuestion, FactCheckItem,
  DebatePrompt, CourtQuestion, AchievementDef,
} from "@/types/game";

export const SOURCE_BOOK =
  "Giáo trình Lịch sử Đảng Cộng sản Việt Nam — Bộ Giáo dục và Đào tạo (tr.240–251)";

// ── HISTORICAL FACTS (sourced) ──────────────────────────────
export const FACTS: HistoricalFact[] = [
  { id: "f_reunify_hiepthuong", text: "Hội nghị Hiệp thương chính trị hai đoàn đại biểu Bắc – Nam họp tại Sài Gòn (15–21/11/1975) khẳng định: nước Việt Nam, dân tộc Việt Nam là một, cần sớm thống nhất về mặt nhà nước.", source: "GT tr.240" },
  { id: "f_tongtuyencu", text: "Ngày 25/4/1976, Tổng tuyển cử bầu Quốc hội chung của nước Việt Nam thống nhất: hơn 23 triệu cử tri (98,77%) đi bầu, bầu ra 492 đại biểu.", source: "GT tr.240" },
  { id: "f_doiten_nuoc", text: "Kỳ họp thứ nhất Quốc hội nước Việt Nam thống nhất (24/6–3/7/1976) tại Hà Nội quyết định đặt tên nước là Cộng hòa xã hội chủ nghĩa Việt Nam; thành phố Sài Gòn đổi tên là Thành phố Hồ Chí Minh; bầu đồng chí Tôn Đức Thắng làm Chủ tịch nước.", source: "GT tr.241" },
  { id: "f_daihoi4", text: "Đại hội đại biểu toàn quốc lần thứ IV của Đảng họp 14–20/12/1976 tại Hà Nội (1.008 đại biểu, hơn 1,5 triệu đảng viên); quyết định đổi tên Đảng Lao động Việt Nam thành Đảng Cộng sản Việt Nam; bầu đồng chí Lê Duẩn làm Tổng Bí thư.", source: "GT tr.242" },
  { id: "f_doingoai_daihoi4", text: "Đại hội IV xác định đường lối đối ngoại coi trọng nhiệm vụ quốc tế, củng cố quan hệ đặc biệt với Lào và Campuchia, đẩy mạnh hợp tác với Liên Xô.", source: "GT tr.245" },
  { id: "f_dietchung", text: "Từ tháng 4/1975, tập đoàn Pôn Pốt đã thi hành chính sách diệt chủng ở Campuchia và tăng cường chống Việt Nam.", source: "GT tr.248" },
  { id: "f_thochu_phuquoc", text: "Ngày 3/5/1975, tập đoàn Pôn Pốt cho quân đổ bộ chiếm các đảo Thổ Chu, Phú Quốc, sau đó tiến hành hàng ngàn vụ tấn công lấn chiếm đất đai, giết hại nhân dân Việt Nam trên toàn tuyến biên giới Tây Nam.", source: "GT tr.248–249" },
  { id: "f_denghidamphan", text: "Đảng và Chính phủ Việt Nam đã nhiều lần đề nghị đàm phán ở bất cứ cấp nào, thời gian nào, ở mọi nơi để giải quyết xung đột nhưng tập đoàn Pôn Pốt đều từ chối.", source: "GT tr.249" },
  { id: "f_tongtiencong1278", text: "Cuối tháng 12/1978, chính quyền Pôn Pốt huy động tổng lực tiến công xâm lược quy mô lớn trên toàn tuyến biên giới Tây Nam với mục tiêu nhanh chóng tiến sâu vào nội địa Việt Nam.", source: "GT tr.249" },
  { id: "f_phancong", text: "Để bảo vệ độc lập và chủ quyền Tổ quốc, quân và dân Việt Nam đã kiên quyết tiến công đánh đuổi bọn xâm lược ra khỏi bờ cõi.", source: "GT tr.249" },
  { id: "f_giaiphong_phnompenh", text: "Thể theo yêu cầu của Mặt trận đoàn kết dân tộc cứu nước Campuchia, từ ngày 26/12/1978 quân tình nguyện Việt Nam phối hợp và giúp đỡ Campuchia tổng tiến công; đến ngày 7/1/1979 giải phóng Phnôm Pênh, đánh đổ chế độ diệt chủng Pôn Pốt.", source: "GT tr.249" },
  { id: "f_hiepuoc_1979", text: "Ngày 18/2/1979, Việt Nam và Campuchia ký Hiệp ước hòa bình, hữu nghị và hợp tác; theo Hiệp ước, quân đội Việt Nam có mặt ở Campuchia để giúp bạn bảo vệ độc lập, chủ quyền, toàn vẹn lãnh thổ và hồi sinh đất nước.", source: "GT tr.249" },
  { id: "f_dieu51", text: "Hành động của Việt Nam là chính nghĩa và xuất phát từ nhu cầu tự vệ chính đáng được ghi nhận trong Điều 51 Hiến chương Liên hợp quốc, được nhân dân Campuchia và thế giới ghi nhận.", source: "GT tr.249" },
  { id: "f_tq_catvientro", text: "Năm 1978, Trung Quốc tuyên bố rút chuyên gia, cắt viện trợ cho Việt Nam, liên tiếp lấn chiếm dẫn đến xung đột trên tuyến biên giới phía Bắc, làm quan hệ Trung Quốc – Việt Nam xấu đi rõ rệt.", source: "GT tr.250" },
  { id: "f_tq_tancong_1779", text: "Ngày 17/2/1979, Trung Quốc huy động hơn 60 vạn quân đồng loạt tấn công toàn tuyến biên giới nước ta từ Lai Châu đến Quảng Ninh, gây ra những thiệt hại rất nặng nề.", source: "GT tr.250" },
  { id: "f_tq_rutquan", text: "Ngày 5/3/1979, Trung Quốc tuyên bố rút quân; song cuộc chiến đấu bảo vệ biên giới phía Bắc vẫn diễn ra nhiều năm sau đó (đặc biệt là mặt trận Vị Xuyên, Hà Giang ngày 12/7/1984).", source: "GT tr.250" },
  { id: "f_fulro", text: "Quân dân cả nước cũng đấu tranh làm thất bại âm mưu, hoạt động phá hoại của lực lượng phản động FULRO vũ trang ở Tây Nguyên.", source: "GT tr.250" },
  { id: "f_camvan", text: "Những khó khăn của đất nước có nguồn gốc từ nền kinh tế thấp kém, thiên tai nặng nề, chiến tranh biên giới và chính sách cấm vận, bao vây, cô lập của Mỹ và các thế lực thù địch.", source: "GT tr.251" },
  { id: "f_tongket_7581", text: "Sau 5 năm 1975–1981, quân dân cả nước đã giành được thành tựu thống nhất nước nhà về mặt nhà nước, chiến thắng trong hai cuộc chiến tranh biên giới và khắc phục một phần hậu quả chiến tranh, thiên tai.", source: "GT tr.250" },
  { id: "f_khoan100", text: "Chỉ thị số 100-CT/TW (13/1/1981) về khoán sản phẩm đến nhóm và người lao động trong hợp tác xã nông nghiệp (Khoán 100); sản lượng lương thực bình quân tăng từ 13,4 triệu tấn/năm (1976–1980) lên 17 triệu tấn/năm (1981–1985).", source: "GT tr.247" },
];

// ── TIMELINE EVENTS (for Timeline Puzzle) ───────────────────
export const TIMELINE: TimelineEvent[] = [
  { id: "t_thongnhat_qh", date: "25/4/1976", sortKey: 19760425, year: 1976, title: "Tổng tuyển cử cả nước", description: "Bầu Quốc hội chung của nước Việt Nam thống nhất; hơn 23 triệu cử tri đi bầu (98,77%).", source: "GT tr.240" },
  { id: "t_doiten", date: "2/7/1976", sortKey: 19760702, year: 1976, title: "Đặt tên nước CHXHCN Việt Nam", description: "Kỳ họp thứ nhất Quốc hội thống nhất đặt tên nước Cộng hòa xã hội chủ nghĩa Việt Nam, đổi tên Sài Gòn thành TP. Hồ Chí Minh.", source: "GT tr.241" },
  { id: "t_daihoi4", date: "12/1976", sortKey: 19761214, year: 1976, title: "Đại hội IV của Đảng", description: "Đổi tên thành Đảng Cộng sản Việt Nam, bầu đồng chí Lê Duẩn làm Tổng Bí thư.", source: "GT tr.242" },
  { id: "t_thochu", date: "3/5/1975", sortKey: 19750503, year: 1975, title: "Pôn Pốt chiếm Thổ Chu, Phú Quốc", description: "Tập đoàn Pôn Pốt cho quân đổ bộ chiếm đảo Thổ Chu, Phú Quốc, mở đầu hàng ngàn vụ lấn chiếm biên giới Tây Nam.", source: "GT tr.248" },
  { id: "t_tongtiencong", date: "12/1978", sortKey: 19781222, year: 1978, title: "Pôn Pốt tổng tiến công biên giới Tây Nam", description: "Cuối tháng 12/1978, Pôn Pốt huy động tổng lực xâm lược quy mô lớn trên toàn tuyến biên giới Tây Nam.", source: "GT tr.249" },
  { id: "t_quan_tinhnguyen", date: "26/12/1978", sortKey: 19781226, year: 1978, title: "Quân tình nguyện Việt Nam phối hợp phản công", description: "Theo yêu cầu của Mặt trận đoàn kết dân tộc cứu nước Campuchia, quân tình nguyện Việt Nam phối hợp tổng tiến công.", source: "GT tr.249" },
  { id: "t_phnompenh", date: "7/1/1979", sortKey: 19790107, year: 1979, title: "Giải phóng Phnôm Pênh", description: "Đánh đổ chế độ diệt chủng Pôn Pốt, giải phóng thủ đô Phnôm Pênh.", source: "GT tr.249" },
  { id: "t_tq_tancong", date: "17/2/1979", sortKey: 19790217, year: 1979, title: "Chiến tranh biên giới phía Bắc", description: "Trung Quốc huy động hơn 60 vạn quân tấn công toàn tuyến biên giới phía Bắc từ Lai Châu đến Quảng Ninh.", source: "GT tr.250" },
  { id: "t_hiepuoc", date: "18/2/1979", sortKey: 19790218, year: 1979, title: "Hiệp ước hòa bình Việt Nam – Campuchia", description: "Việt Nam và Campuchia ký Hiệp ước hòa bình, hữu nghị và hợp tác.", source: "GT tr.249" },
  { id: "t_tq_rutquan", date: "5/3/1979", sortKey: 19790305, year: 1979, title: "Trung Quốc tuyên bố rút quân", description: "Trung Quốc tuyên bố rút quân nhưng xung đột biên giới phía Bắc còn kéo dài nhiều năm.", source: "GT tr.250" },
  { id: "t_hienphap", date: "18/12/1980", sortKey: 19801218, year: 1980, title: "Quốc hội thông qua Hiến pháp mới", description: "Hiến pháp nước CHXHCN Việt Nam được Quốc hội thông qua ngày 18/12/1980.", source: "GT tr.248" },
  { id: "t_khoan100", date: "13/1/1981", sortKey: 19810113, year: 1981, title: "Chỉ thị 100 – Khoán 100", description: "Khoán sản phẩm đến nhóm và người lao động trong hợp tác xã nông nghiệp.", source: "GT tr.247" },
];

// ── CHARACTERS / WITNESSES ──────────────────────────────────
// Roles are framed as in-game investigative personas grounded in
// documented facts; no fabricated quotes attributed to real figures.
export const CHARACTERS: Character[] = [
  { id: "narrator", name: "Người dẫn chuyện", role: "Hồ sơ điều tra", faction: "press", bio: "Giọng dẫn dắt hồ sơ điều tra Chiến dịch Sự Thật.", portraitPrompt: "no portrait" },
  { id: "alex", name: "Alex Morgan", role: "Nhà báo quốc tế (nhân vật người chơi)", faction: "press", bio: "Phóng viên quốc tế năm 1980 điều tra sự thật về tình hình Đông Dương 1975–1981.", portraitPrompt: "Semi-realistic historical documentary portrait of an international press journalist in 1980, neutral trench coat, press badge, film-grain, cinematic side lighting, muted earth tones, no modern technology, no anime style." },
  { id: "border_officer", name: "Sĩ quan biên phòng", role: "Nhân chứng biên giới Tây Nam", faction: "vietnam", bio: "Chứng kiến các vụ Pôn Pốt lấn chiếm và tấn công biên giới Tây Nam từ 1975.", portraitPrompt: "Semi-realistic 1979 Vietnamese border guard officer portrait, period-accurate plain olive uniform, weathered face, documentary cinematic lighting, no inaccurate insignia, no modern gear." },
  { id: "khmer_survivor", name: "Người sống sót Campuchia", role: "Nhân chứng nạn diệt chủng", faction: "cambodia", bio: "Người dân Campuchia sống sót dưới chế độ diệt chủng Pôn Pốt 1975–1979.", portraitPrompt: "Semi-realistic 1979 Cambodian genocide survivor portrait, plain dark clothing, sorrowful dignified expression, documentary lighting, historically respectful, no graphic content." },
  { id: "un_diplomat", name: "Nhà ngoại giao LHQ", role: "Quan sát viên Liên hợp quốc", faction: "un", bio: "Phân tích khía cạnh pháp lý quốc tế, Điều 51 Hiến chương Liên hợp quốc và bối cảnh cấm vận, cô lập.", portraitPrompt: "Semi-realistic 1980 United Nations diplomat portrait in a formal grey suit, UN-style assembly hall background, cinematic neutral lighting, no logos, no modern devices." },
  { id: "vn_official", name: "Cán bộ ngoại giao Việt Nam", role: "Người phát ngôn lập trường Việt Nam", faction: "vietnam", bio: "Trình bày lập trường chính nghĩa và đề nghị đàm phán hòa bình nhiều lần của Việt Nam.", portraitPrompt: "Semi-realistic 1979 Vietnamese diplomat portrait, modest dark suit, calm composed expression, archive office background, documentary cinematic light, period accurate." },
];

// ── EVIDENCE (Evidence Board) ───────────────────────────────
export const EVIDENCE: Evidence[] = [
  { id: "e_thochu", title: "Báo cáo: Đổ bộ chiếm Thổ Chu – Phú Quốc", type: "document", summary: "Ngày 3/5/1975, quân Pôn Pốt đổ bộ chiếm các đảo Thổ Chu, Phú Quốc.", fact: "Đây là một trong những hành động xâm lược đầu tiên mở màn cho hàng ngàn vụ lấn chiếm biên giới Tây Nam.", source: "GT tr.248", location: "vietnam_border", imagePrompt: "Semi-realistic 1975 declassified military report document about an amphibious landing on Tho Chu and Phu Quoc islands, aged paper, typewriter Vietnamese text, red CLASSIFIED-style stamp, documentary lighting.", supports: ["history", "investigation"] },
  { id: "e_dietchung_testimony", title: "Lời chứng: Chính sách diệt chủng", type: "testimony", summary: "Từ tháng 4/1975 tập đoàn Pôn Pốt thi hành chính sách diệt chủng ở Campuchia.", fact: "Chế độ Pôn Pốt thực hiện diệt chủng đối với chính nhân dân Campuchia.", source: "GT tr.248", location: "cambodia", imagePrompt: "Semi-realistic 1979 Cambodia witness testimony page, plain typed transcript, somber documentary tone, aged paper, respectful, no graphic imagery.", supports: ["history", "diplomacy"] },
  { id: "e_border_attacks", title: "Bản đồ: Các vụ tấn công biên giới Tây Nam", type: "map", summary: "Hàng ngàn vụ tấn công lấn chiếm đất đai, giết hại nhân dân Việt Nam trên toàn tuyến biên giới Tây Nam.", fact: "Pôn Pốt tiến hành tấn công có hệ thống dọc toàn tuyến biên giới Tây Nam.", source: "GT tr.248–249", location: "vietnam_border", imagePrompt: "Semi-realistic 1978 hand-annotated military map of the Vietnam–Cambodia southwest border with marked incursion points, aged paper, red ink markings, documentary lighting, period accurate.", supports: ["investigation", "history"] },
  { id: "e_negotiation_offers", title: "Công hàm: Đề nghị đàm phán bị từ chối", type: "document", summary: "Việt Nam nhiều lần đề nghị đàm phán ở bất cứ cấp nào, thời gian nào nhưng Pôn Pốt từ chối.", fact: "Việt Nam chủ động tìm giải pháp hòa bình trước khi buộc phải tự vệ.", source: "GT tr.249", location: "united_nations", imagePrompt: "Semi-realistic 1978 diplomatic note (công hàm) proposing negotiations, official letterhead, typed Vietnamese, aged paper, formal stamp, documentary lighting.", supports: ["diplomacy", "history"] },
  { id: "e_tongtiencong_1278", title: "Tin tức: Tổng tiến công cuối 12/1978", type: "newspaper", summary: "Cuối tháng 12/1978 Pôn Pốt huy động tổng lực xâm lược quy mô lớn nhằm tiến sâu vào nội địa Việt Nam.", fact: "Cuộc xâm lược quy mô lớn buộc Việt Nam phải phản công tự vệ.", source: "GT tr.249", location: "international_press", imagePrompt: "Semi-realistic 1979 international newspaper front page reporting a large-scale border invasion, black-and-white print, period typography, aged newsprint, documentary lighting.", supports: ["history", "investigation"] },
  { id: "e_volunteer_army", title: "Hồ sơ: Quân tình nguyện Việt Nam", type: "document", summary: "Từ 26/12/1978, quân tình nguyện Việt Nam phối hợp giúp Campuchia tổng tiến công.", fact: "Việt Nam hành động theo yêu cầu của Mặt trận đoàn kết dân tộc cứu nước Campuchia.", source: "GT tr.249", location: "cambodia", imagePrompt: "Semi-realistic 1979 official record about Vietnamese volunteer forces assisting Cambodia, typed Vietnamese document, aged paper, official stamp, documentary lighting.", supports: ["history", "diplomacy"] },
  { id: "e_phnompenh_liberation", title: "Ảnh: Giải phóng Phnôm Pênh 7/1/1979", type: "photo", summary: "Ngày 7/1/1979 giải phóng Phnôm Pênh, đánh đổ chế độ diệt chủng Pôn Pốt.", fact: "Sự sụp đổ của chế độ Pôn Pốt chấm dứt nạn diệt chủng ở Campuchia.", source: "GT tr.249", location: "cambodia", imagePrompt: "Semi-realistic January 1979 documentary photograph of liberated Phnom Penh, empty boulevards, liberation atmosphere, black-and-white film grain, historically respectful, no graphic content.", supports: ["history", "diplomacy"] },
  { id: "e_treaty_1979", title: "Hiệp ước hòa bình, hữu nghị 18/2/1979", type: "treaty", summary: "Việt Nam và Campuchia ký Hiệp ước hòa bình, hữu nghị và hợp tác ngày 18/2/1979.", fact: "Quân đội Việt Nam có mặt ở Campuchia theo Hiệp ước để giúp bạn bảo vệ độc lập và hồi sinh đất nước.", source: "GT tr.249", location: "united_nations", imagePrompt: "Semi-realistic 1979 bilateral treaty document with two flags, formal signatures, aged official paper, seals, documentary lighting, period accurate.", supports: ["diplomacy", "history"] },
  { id: "e_article51", title: "Văn bản: Điều 51 Hiến chương LHQ", type: "document", summary: "Hành động của Việt Nam xuất phát từ quyền tự vệ chính đáng ghi nhận trong Điều 51 Hiến chương Liên hợp quốc.", fact: "Quyền tự vệ chính đáng là cơ sở pháp lý quốc tế cho hành động của Việt Nam.", source: "GT tr.249", location: "united_nations", imagePrompt: "Semi-realistic excerpt page of the United Nations Charter Article 51 about the right of self-defense, official document typography, aged paper, documentary lighting.", supports: ["diplomacy"] },
  { id: "e_china_aid_cut", title: "Tin: Trung Quốc cắt viện trợ (1978)", type: "newspaper", summary: "Năm 1978 Trung Quốc tuyên bố rút chuyên gia, cắt viện trợ và lấn chiếm biên giới phía Bắc.", fact: "Quan hệ Trung Quốc – Việt Nam xấu đi rõ rệt từ năm 1978.", source: "GT tr.250", location: "international_press", imagePrompt: "Semi-realistic 1978 newspaper clipping about China withdrawing experts and cutting aid, black-and-white newsprint, period typography, aged paper.", supports: ["history", "investigation"] },
  { id: "e_north_border_war", title: "Bản đồ: Biên giới phía Bắc 17/2/1979", type: "map", summary: "Ngày 17/2/1979 Trung Quốc huy động hơn 60 vạn quân tấn công từ Lai Châu đến Quảng Ninh.", fact: "Việt Nam đồng thời phải bảo vệ cả biên giới Tây Nam và phía Bắc.", source: "GT tr.250", location: "vietnam_border", imagePrompt: "Semi-realistic 1979 military map of Vietnam northern border from Lai Chau to Quang Ninh with offensive arrows, aged paper, red markings, documentary lighting.", supports: ["history", "investigation"] },
  { id: "e_embargo", title: "Hồ sơ: Chính sách cấm vận, bao vây, cô lập", type: "document", summary: "Khó khăn của Việt Nam có nguồn gốc từ chính sách cấm vận, bao vây, cô lập của Mỹ và các thế lực thù địch.", fact: "Việt Nam bị bao vây, cô lập về kinh tế trong giai đoạn 1975–1981.", source: "GT tr.251", location: "international_press", imagePrompt: "Semi-realistic 1980 economic policy briefing document about embargo and isolation, typed report, charts, aged paper, documentary lighting.", supports: ["diplomacy", "investigation"] },
];

// ── INVESTIGATION LOCATIONS ─────────────────────────────────
export const LOCATIONS: InvestigationLocation[] = [
  { id: "cambodia", name: "Campuchia", description: "Điều tra nạn diệt chủng Pôn Pốt và sự hồi sinh sau ngày 7/1/1979.", backgroundPrompt: "Semi-realistic 1979 Phnom Penh cityscape, documentary cinematic lighting, muted tones, period-accurate, no modern technology, no anime.", evidenceIds: ["e_dietchung_testimony", "e_volunteer_army", "e_phnompenh_liberation"] },
  { id: "vietnam_border", name: "Biên giới Việt Nam", description: "Thu thập chứng cứ về các vụ lấn chiếm, tấn công ở biên giới Tây Nam và phía Bắc.", backgroundPrompt: "Semi-realistic 1978 Vietnam southwest border outpost landscape, watchtower, rice paddies, documentary cinematic light, muted earthy tones, period accurate.", evidenceIds: ["e_thochu", "e_border_attacks", "e_north_border_war"] },
  { id: "united_nations", name: "Liên hợp quốc", description: "Phân tích khía cạnh pháp lý quốc tế và các nỗ lực ngoại giao.", backgroundPrompt: "Semi-realistic 1980 United Nations general assembly hall interior, rows of seats, neutral cinematic lighting, period accurate, no logos.", evidenceIds: ["e_negotiation_offers", "e_treaty_1979", "e_article51"] },
  { id: "international_press", name: "Báo chí quốc tế", description: "Đối chiếu các bản tin quốc tế với sự thật lịch sử từ giáo trình.", backgroundPrompt: "Semi-realistic 1980 international newsroom, typewriters, stacks of newspapers, teletype machines, warm desk lamps, documentary cinematic lighting, period accurate.", evidenceIds: ["e_tongtiencong_1278", "e_china_aid_cut", "e_embargo"] },
];

// ── QUIZ QUESTIONS ──────────────────────────────────────────
export const QUIZ: QuizQuestion[] = [
  { id: "q_phnompenh", prompt: "Quân tình nguyện Việt Nam phối hợp giải phóng Phnôm Pênh, đánh đổ chế độ diệt chủng Pôn Pốt vào ngày nào?", options: ["7/1/1979", "17/2/1979", "30/4/1975", "18/2/1979"], answerIndex: 0, explanation: "Đến ngày 7/1/1979 giải phóng Phnôm Pênh, đánh đổ chế độ diệt chủng Pôn Pốt.", source: "GT tr.249", category: "history" },
  { id: "q_thochu", prompt: "Hành động mở màn lấn chiếm biên giới Tây Nam ngày 3/5/1975 của tập đoàn Pôn Pốt là gì?", options: ["Ký hiệp ước với Việt Nam", "Đổ bộ chiếm đảo Thổ Chu, Phú Quốc", "Tấn công biên giới phía Bắc", "Đề nghị đàm phán"], answerIndex: 1, explanation: "Ngày 3/5/1975, chúng cho quân đổ bộ chiếm các đảo Thổ Chu, Phú Quốc.", source: "GT tr.248", category: "history" },
  { id: "q_china", prompt: "Ngày 17/2/1979, Trung Quốc huy động bao nhiêu quân tấn công biên giới phía Bắc Việt Nam?", options: ["Hơn 20 vạn", "Hơn 40 vạn", "Hơn 60 vạn", "Hơn 80 vạn"], answerIndex: 2, explanation: "Trung Quốc huy động hơn 60 vạn quân đồng loạt tấn công từ Lai Châu đến Quảng Ninh.", source: "GT tr.250", category: "history" },
  { id: "q_treaty", prompt: "Hiệp ước hòa bình, hữu nghị và hợp tác giữa Việt Nam và Campuchia được ký ngày nào?", options: ["7/1/1979", "18/2/1979", "5/3/1979", "26/12/1978"], answerIndex: 1, explanation: "Ngày 18/2/1979, Việt Nam và Campuchia ký Hiệp ước hòa bình, hữu nghị và hợp tác.", source: "GT tr.249", category: "diplomacy" },
  { id: "q_article51", prompt: "Cơ sở pháp lý quốc tế cho hành động tự vệ của Việt Nam được ghi nhận trong văn bản nào?", options: ["Điều 51 Hiến chương Liên hợp quốc", "Hiệp định Genève", "Hiệp định Paris", "Tuyên ngôn nhân quyền"], answerIndex: 0, explanation: "Hành động của Việt Nam xuất phát từ nhu cầu tự vệ chính đáng được ghi nhận trong Điều 51 Hiến chương Liên hợp quốc.", source: "GT tr.249", category: "diplomacy" },
  { id: "q_embargo", prompt: "Đâu là một nguồn gốc khách quan gây khó khăn cho kinh tế Việt Nam 1975–1981?", options: ["Giá dầu thế giới giảm", "Chính sách cấm vận, bao vây, cô lập của Mỹ", "Khủng hoảng tài chính châu Á", "Thiếu lao động"], answerIndex: 1, explanation: "Khó khăn có nguồn gốc từ kinh tế thấp kém, thiên tai, chiến tranh biên giới và chính sách cấm vận, bao vây, cô lập của Mỹ và các thế lực thù địch.", source: "GT tr.251", category: "investigation" },
  { id: "q_daihoi4", prompt: "Đại hội IV của Đảng (12/1976) đã quyết định điều gì về tên Đảng?", options: ["Giữ nguyên tên Đảng Lao động Việt Nam", "Đổi thành Đảng Cộng sản Việt Nam", "Đổi thành Đảng Cộng sản Đông Dương", "Đổi thành Đảng Dân chủ"], answerIndex: 1, explanation: "Đại hội IV quyết định đổi tên Đảng Lao động Việt Nam thành Đảng Cộng sản Việt Nam, bầu đồng chí Lê Duẩn làm Tổng Bí thư.", source: "GT tr.242", category: "history" },
  { id: "q_khoan100", prompt: "Chỉ thị 100-CT/TW (13/1/1981) — \"Khoán 100\" — liên quan đến lĩnh vực nào?", options: ["Công nghiệp nặng", "Khoán sản phẩm trong hợp tác xã nông nghiệp", "Ngoại thương", "Quốc phòng"], answerIndex: 1, explanation: "Khoán sản phẩm đến nhóm và người lao động trong hợp tác xã nông nghiệp; sản lượng lương thực tăng từ 13,4 lên 17 triệu tấn/năm.", source: "GT tr.247", category: "investigation" },
];

// ── FACT-CHECK ITEMS (real vs misinformation) ───────────────
export const FACTCHECK: FactCheckItem[] = [
  { id: "fc_khmer_attack", statement: "Tập đoàn Pôn Pốt đã tấn công, lấn chiếm các vùng biên giới Tây Nam của Việt Nam.", isTrue: true, explanation: "ĐÚNG. Từ 3/5/1975, Pôn Pốt chiếm Thổ Chu, Phú Quốc rồi tiến hành hàng ngàn vụ tấn công trên toàn tuyến biên giới Tây Nam.", source: "GT tr.248–249" },
  { id: "fc_no_conflict", statement: "Việt Nam tiến vào Campuchia mà trước đó không hề có bất kỳ xung đột nào.", isTrue: false, explanation: "SAI. Trước đó Pôn Pốt đã tiến hành chính sách diệt chủng và tổng tiến công xâm lược biên giới Tây Nam; Việt Nam buộc phải tự vệ.", source: "GT tr.248–249" },
  { id: "fc_negotiation", statement: "Việt Nam đã nhiều lần đề nghị đàm phán hòa bình nhưng tập đoàn Pôn Pốt từ chối.", isTrue: true, explanation: "ĐÚNG. Đảng và Chính phủ Việt Nam nhiều lần đề nghị đàm phán ở bất cứ cấp nào, thời gian nào nhưng Pôn Pốt đều từ chối.", source: "GT tr.249" },
  { id: "fc_dietchung", statement: "Chế độ Pôn Pốt thi hành chính sách diệt chủng ở Campuchia.", isTrue: true, explanation: "ĐÚNG. Từ tháng 4/1975 tập đoàn Pôn Pốt thi hành chính sách diệt chủng ở Campuchia.", source: "GT tr.248" },
  { id: "fc_selfdefense", statement: "Hành động của Việt Nam không có bất kỳ cơ sở pháp lý quốc tế nào.", isTrue: false, explanation: "SAI. Hành động của Việt Nam xuất phát từ quyền tự vệ chính đáng được ghi nhận trong Điều 51 Hiến chương Liên hợp quốc.", source: "GT tr.249" },
  { id: "fc_request", statement: "Quân tình nguyện Việt Nam giúp Campuchia theo yêu cầu của Mặt trận đoàn kết dân tộc cứu nước Campuchia.", isTrue: true, explanation: "ĐÚNG. Thể theo yêu cầu của Mặt trận đoàn kết dân tộc cứu nước Campuchia, quân tình nguyện Việt Nam phối hợp tổng tiến công.", source: "GT tr.249" },
  { id: "fc_china", statement: "Trung Quốc không hề liên quan đến xung đột biên giới với Việt Nam năm 1979.", isTrue: false, explanation: "SAI. Ngày 17/2/1979 Trung Quốc huy động hơn 60 vạn quân tấn công toàn tuyến biên giới phía Bắc Việt Nam.", source: "GT tr.250" },
  { id: "fc_embargo", statement: "Sau 1975 Việt Nam chịu chính sách cấm vận, bao vây, cô lập của Mỹ và các thế lực thù địch.", isTrue: true, explanation: "ĐÚNG. Đây là một trong những nguồn gốc khách quan gây khó khăn cho kinh tế Việt Nam giai đoạn này.", source: "GT tr.251" },
];

// ── DEBATE PROMPTS (Debate Arena) ───────────────────────────
export const DEBATE_PROMPTS: DebatePrompt[] = [
  { id: "d_r1", question: "Việt Nam tự ý đưa quân sang nước khác — đó rõ ràng là hành động xâm lược!", keyEvidenceIds: ["e_dietchung_testimony", "e_tongtiencong_1278", "e_volunteer_army", "e_article51"], source: "GT tr.248–249" },
  { id: "d_r2", question: "Trước đó biên giới vốn yên bình; chính Việt Nam mới là bên khơi mào xung đột.", keyEvidenceIds: ["e_thochu", "e_border_attacks", "e_tongtiencong_1278"], source: "GT tr.248–249" },
  { id: "d_r3", question: "Việt Nam chưa bao giờ thực lòng muốn hòa bình, chỉ muốn dùng vũ lực.", keyEvidenceIds: ["e_negotiation_offers", "e_tongtiencong_1278"], source: "GT tr.249" },
  { id: "d_r4", question: "Hành động này chẳng dựa trên bất kỳ cơ sở pháp lý quốc tế nào.", keyEvidenceIds: ["e_article51", "e_treaty_1979"], source: "GT tr.249" },
  { id: "d_r5", question: "Quân đội Việt Nam ở lại Campuchia chẳng qua là chiếm đóng.", keyEvidenceIds: ["e_treaty_1979", "e_phnompenh_liberation", "e_dietchung_testimony"], source: "GT tr.249" },
  { id: "d_r6", question: "Việt Nam bị cô lập, cấm vận là do tự mình gây ra, không liên quan thế lực bên ngoài.", keyEvidenceIds: ["e_embargo", "e_china_aid_cut"], source: "GT tr.250–251" },
];

// ── FINAL HISTORICAL COURT QUESTIONS ────────────────────────
export const COURT_QUESTIONS: CourtQuestion[] = [
  { id: "c_why_enter", question: "Vì sao Việt Nam đưa quân tình nguyện vào Campuchia?", requiredEvidenceIds: ["e_dietchung_testimony", "e_tongtiencong_1278", "e_volunteer_army", "e_treaty_1979"], modelAnswer: "Pôn Pốt thi hành diệt chủng và tổng tiến công xâm lược biên giới Tây Nam (cuối 12/1978); thể theo yêu cầu của Mặt trận đoàn kết dân tộc cứu nước Campuchia, quân tình nguyện Việt Nam phối hợp phản công, giải phóng Phnôm Pênh 7/1/1979, sau đó ký Hiệp ước hòa bình 18/2/1979.", source: "GT tr.248–249" },
  { id: "c_khmer_actions", question: "Tập đoàn Khmer Đỏ (Pôn Pốt) đã có những hành động gì?", requiredEvidenceIds: ["e_dietchung_testimony", "e_thochu", "e_border_attacks", "e_tongtiencong_1278"], modelAnswer: "Từ 4/1975 thi hành chính sách diệt chủng ở Campuchia; ngày 3/5/1975 chiếm Thổ Chu, Phú Quốc; tiến hành hàng ngàn vụ tấn công biên giới Tây Nam; cuối 12/1978 tổng tiến công xâm lược quy mô lớn và từ chối mọi đề nghị đàm phán.", source: "GT tr.248–249" },
  { id: "c_why_sanctioned", question: "Vì sao Việt Nam bị cấm vận, bao vây, cô lập?", requiredEvidenceIds: ["e_embargo", "e_china_aid_cut", "e_treaty_1979"], modelAnswer: "Trong bối cảnh quốc tế phức tạp, Việt Nam chịu chính sách cấm vận, bao vây, cô lập của Mỹ và các thế lực thù địch; cùng với nền kinh tế thấp kém, thiên tai và hai cuộc chiến tranh biên giới, đây là nguồn gốc khách quan gây khó khăn nghiêm trọng cho đất nước 1975–1981.", source: "GT tr.250–251" },
];

// ── ACHIEVEMENTS ────────────────────────────────────────────
export const ACHIEVEMENTS: AchievementDef[] = [
  { id: "historian", name: "Nhà Sử học", description: "Thu thập toàn bộ chứng cứ.", icon: "BookOpen" },
  { id: "diplomat", name: "Nhà Ngoại giao", description: "Hiểu mọi góc nhìn (hoàn thành các câu hỏi ngoại giao).", icon: "Handshake" },
  { id: "factchecker", name: "Người Kiểm chứng", description: "Không mắc lỗi nào trong Fact Check.", icon: "ShieldCheck" },
  { id: "investigator", name: "Điều tra viên", description: "Hoàn thành tất cả các cuộc điều tra.", icon: "Search" },
  { id: "debate_master", name: "Bậc thầy Tranh biện", description: "Chiến thắng tại Đấu trường Tranh biện.", icon: "Swords" },
  { id: "truth_seeker", name: "Người tìm Sự thật", description: "Mở khóa kết thúc thật (hoàn thành Phiên tòa Lịch sử).", icon: "Scale" },
];

// ── lookup helpers ──────────────────────────────────────────
export const evidenceById = (id: string) => EVIDENCE.find((e) => e.id === id);
export const characterById = (id: string) => CHARACTERS.find((c) => c.id === id);
export const TOTAL_EVIDENCE = EVIDENCE.length;
