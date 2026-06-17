import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SOURCE_BOOK } from "@/content/history";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="font-mono text-lg font-bold tracking-wide">GIỚI THIỆU</h1>
      <Card><CardHeader><CardTitle>OPERATION TRUTH — Cuộc Chiến Giành Sự Thật</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed">
          <p>Trò chơi giáo dục lịch sử dạng chiến dịch điều tra tuyến tính. Người chơi vào vai nhà báo quốc tế năm 1980,
          đi qua 10 chặng dọc dòng thời gian 1975–1981 để tìm ra sự thật về quan hệ Việt Nam – Campuchia, nạn diệt chủng
          Pôn Pốt, chiến tranh biên giới và chính sách cấm vận.</p>
          <p><b>Nguồn sử liệu:</b> Toàn bộ nội dung lịch sử trích nghiêm ngặt từ {SOURCE_BOOK}. Không hư cấu lịch sử.</p>
          <p><b>Cách chơi:</b> Nhấn vào khung thoại để tiếp tục; dùng thanh điều khiển (Lùi · Tự động · Bỏ qua · Nhật ký · Ẩn · Thoát).
          Thu thập chứng cứ, kiểm chứng thông tin, sắp xếp dòng thời gian, tranh biện và hoàn thành Phiên tòa Lịch sử.</p>
          <p><b>Điểm:</b> Lịch sử + Điều tra + Ngoại giao = Tổng điểm, xếp hạng toàn cầu (khi bật Supabase).</p>
          <p className="text-muted-foreground">Sản phẩm phục vụ học tập môn VNR202.</p>
          <div className="flex gap-3 pt-2">
            <Link href="/play" className="text-primary underline">Vào hành trình</Link>
            <Link href="/" className="text-primary underline">Về menu</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
