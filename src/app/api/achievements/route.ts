import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ rows: [], configured: false });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ rows: [] });
  const { data } = await supabase.from("achievements").select("*").eq("user_id", user.id);
  return NextResponse.json({ rows: data ?? [], configured: true });
}

export async function POST(req: Request) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ ok: false, configured: false });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ ok: false, error: "unauthenticated" }, { status: 401 });
  const { codes } = await req.json().catch(() => ({ codes: [] }));
  const rows = (codes as string[] ?? []).map((code) => ({ user_id: user.id, code }));
  if (rows.length) await supabase.from("achievements").upsert(rows, { onConflict: "user_id,code" });
  return NextResponse.json({ ok: true });
}
