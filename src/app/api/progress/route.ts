import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ ok: false, configured: false });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ ok: false, error: "unauthenticated" }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body?.evidence_ids?.length) return NextResponse.json({ ok: true, synced: 0 });
  const rows = (body.evidence_ids as string[]).map((evidence_id) => ({ user_id: user.id, evidence_id }));
  const { error } = await supabase.from("evidence").upsert(rows, { onConflict: "user_id,evidence_id" });
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, synced: rows.length });
}
