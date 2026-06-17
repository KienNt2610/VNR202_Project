"use client";
import { useState } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signIn() {
    const supabase = createClient();
    if (!supabase) { setError("Chưa cấu hình Supabase."); return; }
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? location.origin}/auth/callback` },
    });
    if (error) setError(error.message); else setSent(true);
  }

  return (
    <div className="mx-auto max-w-md">
      <Card><CardHeader><CardTitle>Đăng nhập</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {!isSupabaseConfigured && <p className="text-sm text-folder">Chế độ ngoại tuyến: bạn vẫn chơi được, nhưng điểm chỉ lưu cục bộ.</p>}
          {sent ? (
            <p className="text-sm text-teletype">Đã gửi liên kết đăng nhập tới email của bạn. Hãy kiểm tra hộp thư.</p>
          ) : (
            <>
              <input className="w-full rounded-md border border-input bg-background px-3 py-2" type="email"
                placeholder="email@truong.edu.vn" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Button className="w-full" onClick={signIn} disabled={!email}>Gửi liên kết đăng nhập (Magic Link)</Button>
              {error && <p className="text-sm text-destructive">{error}</p>}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
