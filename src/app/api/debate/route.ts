import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Lightweight matchmaking endpoint (alternative to the client-side helper).
export async function POST(req: Request) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ ok: false, configured: false });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ ok: false, error: "unauthenticated" }, { status: 401 });
  const { promptId } = await req.json().catch(() => ({ promptId: null }));
  if (!promptId) return NextResponse.json({ ok: false, error: "promptId required" }, { status: 400 });

  const { data: waiting } = await supabase.from("debate_matches")
    .select("*").eq("status", "waiting").eq("prompt_id", promptId).neq("player_a", user.id).limit(1);

  if (waiting?.length) {
    const m = waiting[0];
    await supabase.from("debate_matches").update({ player_b: user.id, status: "active" }).eq("id", m.id);
    return NextResponse.json({ ok: true, match: { ...m, player_b: user.id, status: "active" } });
  }
  const { data: created } = await supabase.from("debate_matches")
    .insert({ prompt_id: promptId, player_a: user.id, status: "waiting" }).select().single();
  return NextResponse.json({ ok: true, match: created });
}
