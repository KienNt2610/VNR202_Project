import type { GameMode } from "@/types/game";

export const APP_NAME = "OPERATION TRUTH";
export const APP_SUBTITLE = "Cuộc Chiến Giành Sự Thật";
export const SPEEDRUN_LIMIT_MS = 10 * 60 * 1000; // 10 minutes

export const POINTS = {
  quizCorrect: 10,
  factCheckCorrect: 8,
  factCheckWrong: -4,
  timelineCorrect: 12,
  evidenceCollected: 6,
  storyChoice: 5,
  debateWin: 30,
  courtCorrect: 20,
};

export interface ModeMeta {
  id: GameMode;
  title: string;
  blurb: string;
  href: string;
  icon: string; // lucide icon name
  multiplayer?: boolean;
}

export const MODES: ModeMeta[] = [
  { id: "story", title: "Cốt truyện (Visual Novel)", blurb: "Theo chân nhà báo Alex Morgan, lựa chọn lời thoại và mở khóa chứng cứ.", href: "/play/story", icon: "BookOpen" },
  { id: "investigation", title: "Điều tra", blurb: "Khám phá Campuchia, biên giới, LHQ, báo chí — thu thập chứng cứ.", href: "/play/investigation", icon: "Search" },
  { id: "timeline", title: "Sắp xếp Mốc thời gian", blurb: "Sắp xếp đúng các sự kiện 1975–1981.", href: "/play/timeline", icon: "CalendarClock" },
  { id: "factcheck", title: "Kiểm chứng Sự thật", blurb: "Phân biệt thông tin thật và thông tin sai lệch.", href: "/play/factcheck", icon: "ShieldCheck" },
  { id: "speedrun", title: "Speedrun", blurb: "Hoàn thành điều tra trong 10 phút — đua tốc độ & độ chính xác.", href: "/play/speedrun", icon: "Timer" },
  { id: "debate", title: "Đấu trường Tranh biện", blurb: "PvP: chọn chứng cứ, ghi điểm theo độ chính xác – đầy đủ – logic.", href: "/play/debate", icon: "Swords", multiplayer: true },
  { id: "court", title: "Phiên tòa Lịch sử", blurb: "Trận cuối: kéo thả chứng cứ để trả lời các câu hỏi then chốt.", href: "/play/court", icon: "Scale" },
];
