import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const limit = Number(new URL(req.url).searchParams.get("limit") ?? "10");
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ rows: [], configured: false });
  const { data, error } = await supabase.from("leaderboard").select("*").limit(limit);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ rows: data, configured: true });
}
