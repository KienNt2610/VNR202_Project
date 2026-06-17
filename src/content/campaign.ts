// ============================================================
// OPERATION TRUTH — CHIẾN DỊCH TUYẾN TÍNH (CAMPAIGN)
// Một mạch truyện liền lạc đi dọc dòng thời gian 1975–1981.
// Mỗi ACT = đoạn kể chuyển cảnh (intro) → minigame → đoạn kể (outro).
// Mọi dữ kiện trích từ Giáo trình Lịch sử Đảng CSVN (tr.240–251).
// ============================================================
import type { Act, Beat } from "@/types/game";

export const CAMPAIGN: Act[] = [
  // ── ACT 1 ────────────────────────────────────────────────
  {
    id: "act1", index: 0, era: "1980", title: "Nhiệm vụ", locationLabel: "Tòa soạn — New York",
    summary: "Nhà báo Alex Morgan nhận nhiệm vụ điều tra sự thật về Đông Dương 1975–1981.",
    icon: "Newspaper", stage: "story",
    intro: [
      { speaker: "narrator", backgroundPrompt: "newsroom", text: "New York, năm 1980. Trên khắp các mặt báo phương Tây là những dòng tít trái ngược nhau về Đông Dương. Đâu là sự thật?" },
      { speaker: "alex", characterOnScreen: "alex", text: "Tôi là Alex Morgan. Người ta giao cho tôi một hồ sơ trống và một câu hỏi: chuyện gì thực sự đã xảy ra giữa Việt Nam và Campuchia?" },
      { speaker: "vn_official", characterOnScreen: "vn_official", text: "Nếu anh muốn hiểu, đừng bắt đầu từ tin đồn. Hãy bắt đầu từ chứng cứ — và từ năm 1975, khi tập đoàn Pôn Pốt bắt đầu thi hành chính sách diệt chủng.",
        choices: [
          { text: "Tôi chỉ tin vào chứng cứ.", score: { investigation: 5 }, reply: "Đúng tinh thần một nhà báo. Lên đường thôi." },
          { text: "Vì sao tôi nên tin ông?", reply: "Tôi không xin anh tin. Tôi mời anh kiểm chứng." },
        ] },
    ],
    outro: [
      { speaker: "narrator", text: "Hồ sơ điều tra chính thức mở. Điểm đến đầu tiên: biên giới Tây Nam." },
    ],
  },

  // ── ACT 2 ────────────────────────────────────────────────
  {
    id: "act2", index: 1, era: "1975", title: "Mầm mống xung đột", locationLabel: "Biên giới Tây Nam",
    summary: "Điều tra hành động lấn chiếm đầu tiên của Pôn Pốt và chính sách diệt chủng.",
    icon: "Search", stage: "investigation", evidenceIds: ["e_thochu", "e_dietchung_testimony"],
    intro: [
      { speaker: "border_officer", characterOnScreen: "border_officer", backgroundPrompt: "border", text: "Anh tới đúng nơi rồi. Ngày 3/5/1975, quân Pôn Pốt đổ bộ chiếm đảo Thổ Chu, Phú Quốc của ta. Đó mới chỉ là khởi đầu." },
      { speaker: "alex", characterOnScreen: "alex", text: "Cho tôi xem hồ sơ. Tôi cần tự mình thu thập từng bằng chứng một." },
    ],
    outro: [
      { speaker: "border_officer", characterOnScreen: "border_officer", text: "Từ tháng 4/1975, chúng còn thi hành chính sách diệt chủng với chính nhân dân Campuchia. Hai mảnh ghép đầu tiên đã nằm trong hồ sơ của anh." },
    ],
  },

  // ── ACT 3 ────────────────────────────────────────────────
  {
    id: "act3", index: 2, era: "1977–1978", title: "Thật hay giả?", locationLabel: "Phòng tin — Báo chí quốc tế",
    summary: "Giữa cơn lũ thông tin trái chiều, phân biệt sự thật và tin sai lệch.",
    icon: "ShieldCheck", stage: "factcheck",
    factcheckIds: ["fc_khmer_attack", "fc_no_conflict", "fc_negotiation", "fc_dietchung"],
    intro: [
      { speaker: "narrator", backgroundPrompt: "newsroom", text: "Trở lại phòng tin, hàng chục bản tin đổ về — nhiều cái mâu thuẫn nhau. Một số nói Việt Nam gây hấn vô cớ; số khác nói ngược lại." },
      { speaker: "alex", characterOnScreen: "alex", text: "Đây là lúc đối chiếu từng câu với chứng cứ tôi đã có. Tin nào thật, tin nào bịa?" },
    ],
    outro: [
      { speaker: "alex", characterOnScreen: "alex", text: "Càng đối chiếu, bức tranh càng rõ: xung đột đã âm ỉ từ trước, và Việt Nam từng nhiều lần đề nghị đàm phán." },
    ],
  },

  // ── ACT 4 ────────────────────────────────────────────────
  {
    id: "act4", index: 3, era: "Cuối 1978", title: "Đỉnh điểm xâm lược", locationLabel: "Toàn tuyến biên giới Tây Nam",
    summary: "Cuộc tổng tiến công quy mô lớn cuối tháng 12/1978 và những đề nghị hòa bình bị từ chối.",
    icon: "Crosshair", stage: "investigation",
    evidenceIds: ["e_border_attacks", "e_negotiation_offers", "e_tongtiencong_1278"],
    intro: [
      { speaker: "border_officer", characterOnScreen: "border_officer", backgroundPrompt: "border", text: "Cuối tháng 12/1978, chúng huy động tổng lực tiến công xâm lược quy mô lớn trên toàn tuyến, hòng tiến sâu vào nội địa ta." },
      { speaker: "vn_official", characterOnScreen: "vn_official", text: "Trước đó ta đã nhiều lần đề nghị đàm phán ở bất cứ cấp nào, thời gian nào — nhưng chúng đều từ chối. Hãy ghi lại điều đó." },
    ],
    outro: [
      { speaker: "alex", characterOnScreen: "alex", text: "Một cuộc xâm lược quy mô lớn sau khi mọi cánh cửa hòa bình bị đóng. Tôi bắt đầu hiểu vì sao mọi chuyện diễn ra như vậy." },
    ],
  },

  // ── ACT 5 ────────────────────────────────────────────────
  {
    id: "act5", index: 4, era: "12/1978 – 1/1979", title: "Giải cứu Campuchia", locationLabel: "Phnôm Pênh",
    summary: "Quân tình nguyện Việt Nam phối hợp phản công, giải phóng Phnôm Pênh ngày 7/1/1979.",
    icon: "Flag", stage: "investigation", evidenceIds: ["e_volunteer_army", "e_phnompenh_liberation"],
    intro: [
      { speaker: "khmer_survivor", characterOnScreen: "khmer_survivor", backgroundPrompt: "phnompenh", text: "Chúng tôi đã sống dưới chế độ diệt chủng từ năm 1975. Rồi một ngày, đoàn quân tới — theo lời kêu gọi của Mặt trận đoàn kết dân tộc cứu nước Campuchia." },
      { speaker: "narrator", text: "Từ 26/12/1978, quân tình nguyện Việt Nam phối hợp tổng tiến công; đến 7/1/1979 giải phóng Phnôm Pênh, đánh đổ chế độ diệt chủng Pôn Pốt." },
    ],
    outro: [
      { speaker: "khmer_survivor", characterOnScreen: "khmer_survivor", text: "Ngày 7 tháng 1 năm 1979 — chúng tôi gọi đó là ngày hồi sinh." },
    ],
  },

  // ── ACT 6 ────────────────────────────────────────────────
  {
    id: "act6", index: 5, era: "2–3/1979", title: "Hai đầu Tổ quốc", locationLabel: "Biên giới phía Bắc",
    summary: "Chiến tranh biên giới phía Bắc 17/2/1979 và chính sách cấm vận, bao vây, cô lập.",
    icon: "Mountain", stage: "investigation",
    evidenceIds: ["e_china_aid_cut", "e_north_border_war", "e_embargo"],
    intro: [
      { speaker: "narrator", backgroundPrompt: "north_border", text: "Trong khi chiến sự Tây Nam chưa nguội, ngày 17/2/1979, Trung Quốc huy động hơn 60 vạn quân tấn công toàn tuyến biên giới phía Bắc, từ Lai Châu đến Quảng Ninh." },
      { speaker: "alex", characterOnScreen: "alex", text: "Việt Nam phải chống đỡ ở cả hai đầu đất nước — đồng thời chịu cấm vận, bao vây, cô lập. Tôi cần tài liệu cho tất cả những điều này." },
    ],
    outro: [
      { speaker: "alex", characterOnScreen: "alex", text: "Giờ thì rõ: đây không phải câu chuyện một chiều. Đó là một đất nước bị dồn vào thế phải tự vệ ở mọi mặt trận." },
    ],
  },

  // ── ACT 7 ────────────────────────────────────────────────
  {
    id: "act7", index: 6, era: "1979", title: "Cơ sở pháp lý", locationLabel: "Liên hợp quốc",
    summary: "Hiệp ước 18/2/1979 và quyền tự vệ chính đáng theo Điều 51 Hiến chương LHQ.",
    icon: "Scale", stage: "investigation", evidenceIds: ["e_treaty_1979", "e_article51"],
    intro: [
      { speaker: "un_diplomat", characterOnScreen: "un_diplomat", backgroundPrompt: "un", text: "Ngày 18/2/1979, Việt Nam và Campuchia ký Hiệp ước hòa bình, hữu nghị và hợp tác. Về pháp lý, hành động của Việt Nam dựa trên quyền tự vệ chính đáng — Điều 51 Hiến chương Liên hợp quốc." },
      { speaker: "alex", characterOnScreen: "alex", text: "Hai văn bản pháp lý này là mảnh ghép cuối cùng. Hồ sơ của tôi đã đầy đủ chứng cứ." },
    ],
    outro: [
      { speaker: "narrator", text: "Mười hai chứng cứ đã được thu thập. Nhưng có chứng cứ thôi chưa đủ — phải bảo vệ được sự thật trước những người hoài nghi." },
    ],
  },

  // ── ACT 8 (Tranh biện) ───────────────────────────────────
  {
    id: "act9", index: 7, era: "1980", title: "Đối chất", locationLabel: "Diễn đàn quốc tế",
    summary: "Tranh biện với một nhà báo hoài nghi: chọn chứng cứ để bảo vệ sự thật.",
    icon: "Swords", stage: "debate", debatePromptId: "d_why_cambodia",
    intro: [
      { speaker: "narrator", backgroundPrompt: "un", text: "Tại một diễn đàn báo chí, một đồng nghiệp hoài nghi thách thức Alex tranh luận công khai." },
      { speaker: "alex", characterOnScreen: "alex", text: "Được thôi. Tôi sẽ để chứng cứ tự lên tiếng. Hãy chọn những bằng chứng vững nhất cho lập luận." },
    ],
    outro: [
      { speaker: "alex", characterOnScreen: "alex", text: "Lập luận dựa trên sự thật luôn có sức nặng riêng. Chỉ còn một bước cuối cùng." },
    ],
  },

  // ── ACT 9 (Phiên tòa cuối) ───────────────────────────────
  {
    id: "act10", index: 8, era: "Kết", title: "Phiên tòa Lịch sử", locationLabel: "Phiên tòa Lịch sử",
    summary: "Trận cuối: lắp ghép chứng cứ để trả lời ba câu hỏi then chốt và công bố sự thật.",
    icon: "Gavel", stage: "court",
    intro: [
      { speaker: "narrator", backgroundPrompt: "court", text: "Tất cả dẫn tới khoảnh khắc này: Phiên tòa Lịch sử. Ba câu hỏi. Mỗi câu cần một lập luận được dựng từ chứng cứ." },
    ],
    outro: [
      { speaker: "narrator", text: "Hồ sơ khép lại. Sự thật — dựa trên chứng cứ và Giáo trình Lịch sử Đảng CSVN — đã được làm sáng tỏ." },
      { speaker: "alex", characterOnScreen: "alex", text: "Tôi đã có câu chuyện của mình. Không phải tin đồn, mà là sự thật có nguồn gốc rõ ràng. Nhiệm vụ hoàn thành." },
      { speaker: "narrator", text: "★ Mở khóa: Chế độ SPEEDRUN (New Game+) — chơi lại toàn chiến dịch và đua thời gian trên bảng xếp hạng." },
    ],
  },
];

export const actById = (id: string) => CAMPAIGN.find((a) => a.id === id);
export const TOTAL_ACTS = CAMPAIGN.length;


// ── CUTSCENE CHUYỂN CẢNH giữa các chặng (click màn hình để tiếp) ──
// Mỗi mảng dẫn dắt người chơi di chuyển tới bối cảnh của chặng kế tiếp.
export const TRANSITIONS: Record<string, Beat[]> = {
  act1: [
    { speaker: "narrator", backgroundPrompt: "travel_plane", text: "Tấm vé một chiều. Alex lên chuyến bay xuyên đêm rời New York, hướng về Đông Dương." },
    { speaker: "alex", characterOnScreen: "alex", backgroundPrompt: "travel_plane", text: "Điểm đến: vùng biên giới Tây Nam của Việt Nam. Sự thật bắt đầu từ nơi tiếng súng đầu tiên vang lên." },
  ],
  act2: [
    { speaker: "narrator", backgroundPrompt: "newsroom", text: "Mang theo những tài liệu đầu tiên, Alex trở lại phòng tin để đối chiếu với các bản tin quốc tế." },
  ],
  act3: [
    { speaker: "narrator", backgroundPrompt: "travel_road", text: "Một chiếc xe jeep đưa Alex ngược trở lại tuyến đầu — nơi tình hình đang nóng lên từng giờ vào cuối năm 1978." },
  ],
  act4: [
    { speaker: "narrator", backgroundPrompt: "travel_river", text: "Theo bước chân đoàn quân tình nguyện, Alex vượt sông sang đất Campuchia, tiến về Phnôm Pênh." },
    { speaker: "alex", characterOnScreen: "alex", backgroundPrompt: "travel_river", text: "Bên kia bờ là một đất nước vừa thoát khỏi địa ngục diệt chủng. Tôi phải tận mắt chứng kiến." },
  ],
  act5: [
    { speaker: "narrator", backgroundPrompt: "travel_road", text: "Chưa kịp lặng đi sau Phnôm Pênh, tin dữ ập đến từ phương Bắc. Alex tức tốc ngược ra biên giới phía Bắc." },
  ],
  act6: [
    { speaker: "narrator", backgroundPrompt: "travel_plane", text: "Với hồ sơ đã dày lên, Alex bay tới trụ sở Liên hợp quốc — nơi khía cạnh pháp lý sẽ được mổ xẻ." },
  ],
  act7: [
    { speaker: "narrator", backgroundPrompt: "un", text: "Hành lang quyền lực. Một đồng nghiệp hoài nghi đã chờ sẵn để thách thức Alex tranh luận công khai." },
  ],
  act8: [
    { speaker: "narrator", backgroundPrompt: "court", text: "Mọi con đường điều tra dẫn về một nơi: Phiên tòa Lịch sử. Đã đến lúc để chứng cứ lên tiếng lần cuối." },
  ],
};
export const transitionFor = (id: string) => TRANSITIONS[id] ?? [];
