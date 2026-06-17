# Kiến trúc

```
src/
├─ app/                      # Next.js App Router
│  ├─ page.tsx               # Menu chính
│  ├─ layout.tsx             # Shell + Providers (React Query)
│  ├─ globals.css            # Theme "Cold War / hồ sơ mật"
│  ├─ play/{story,investigation,timeline,factcheck,speedrun,debate,court}/
│  ├─ leaderboard/ achievements/ profile/
│  ├─ auth/{login, callback}/
│  └─ api/{score,leaderboard,debate,progress,achievements}/  # Route Handlers
├─ components/
│  ├─ ui/                    # shadcn-style primitives (button, card, dialog, tabs, …)
│  ├─ game/                  # DialogueBox, EvidenceCard/Board, ScoreHUD, SceneBackground…
│  └─ layout/                # SiteHeader
├─ content/                  # NGUỒN LỊCH SỬ (history.ts, story.ts, imagePrompts.json, audioPlan.json)
├─ hooks/                    # useAuth, useLeaderboard, useSyncProgress
├─ lib/
│  ├─ supabase/              # client.ts, server.ts (+admin), types.ts
│  ├─ services/gameService.ts# sync điểm/chứng cứ/thành tích + matchmaking
│  ├─ scoring.ts             # công thức điểm, chấm debate & court
│  ├─ constants.ts utils.ts
├─ store/gameStore.ts        # Zustand (persist localStorage) — state game cục bộ
└─ types/game.ts             # type toàn cục

supabase/migrations/0001_init.sql   # schema + RLS + policies + realtime
```

## Luồng dữ liệu
- **Trạng thái game** sống trong `gameStore` (Zustand, persist) → chơi được offline.
- `useSyncProgress` debounce 1.2s đẩy `scores/evidence/achievements` lên Supabase (nếu cấu hình).
- **Leaderboard** = view SQL, `useLeaderboard` poll 15s + subscribe realtime bảng `scores`.
- **Debate PvP**: `findOrCreateMatch` ghép cặp qua bảng `debate_matches` (status waiting→active);
  kết quả ghi `debate_results`; realtime cho cập nhật tức thời. Có fallback AI khi offline.
- Mọi service **degrade an toàn** thành no-op khi chưa cấu hình Supabase.
