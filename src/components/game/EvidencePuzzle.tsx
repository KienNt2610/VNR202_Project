"use client";
import { useMemo, useState } from "react";
import type { Evidence } from "@/types/game";
import { shuffle } from "@/lib/utils";
import {
  DndContext, closestCenter, PointerSensor, KeyboardSensor, useSensor, useSensors, type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GripVertical, Search, Lock, Unlock, ChevronUp, ChevronDown, CheckCircle2, RotateCcw } from "lucide-react";

// ── Két mã số (số/năm then chốt, bám giáo trình tr.248–251) ──
const LOCKS: Record<string, { digits: number; code: number; hint: string }> = {
  e_thochu:               { digits: 4, code: 1975, hint: "Năm Pôn Pốt đổ bộ chiếm đảo Thổ Chu, Phú Quốc (ngày 3/5/…)" },
  e_tongtiencong_1278:    { digits: 4, code: 1978, hint: "Năm Pôn Pốt tổng tiến công xâm lược biên giới Tây Nam (cuối tháng 12/…)" },
  e_phnompenh_liberation: { digits: 4, code: 1979, hint: "Năm giải phóng Phnôm Pênh, đánh đổ chế độ diệt chủng (ngày 7/1/…)" },
  e_north_border_war:     { digits: 2, code: 60,   hint: "Số 'vạn' quân Trung Quốc huy động ngày 17/2/1979 (hơn … vạn)" },
  e_treaty_1979:          { digits: 4, code: 1979, hint: "Năm ký Hiệp ước hòa bình, hữu nghị Việt Nam–Campuchia (ngày 18/2/…)" },
};

function splitFragments(text: string): string[] {
  let parts = text.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
  if (parts.length < 3) {
    const words = text.split(/\s+/);
    const n = Math.min(4, Math.max(3, Math.ceil(words.length / 5)));
    const size = Math.ceil(words.length / n);
    parts = [];
    for (let i = 0; i < words.length; i += size) parts.push(words.slice(i, i + size).join(" "));
  }
  return parts.slice(0, 5);
}

// ============ Mini-game 1: GHÉP MẢNH HỒ SƠ ============
function FragRow({ id, text, status }: { id: string; text: string; status?: "ok" | "bad" }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  return (
    <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center gap-2 rounded border-2 bg-[#f1e7d3] p-2 ${isDragging ? "opacity-60" : ""} ${status === "ok" ? "border-teletype" : status === "bad" ? "border-destructive" : "border-folder/50"}`}>
      <button {...attributes} {...listeners} className="cursor-grab text-ink/40"><GripVertical className="h-5 w-5" /></button>
      <span className="flex-1 font-serif text-sm text-ink">{text}</span>
    </div>
  );
}

function Reassemble({ evidence, onSolved }: { evidence: Evidence; onSolved: () => void }) {
  const fragments = useMemo(() => splitFragments(evidence.fact), [evidence]);
  // id "f{originalIndex}"; solution = f0,f1,...
  const [order, setOrder] = useState<string[]>(() => {
    const ids = fragments.map((_, i) => `f${i}`);
    let s = shuffle(ids);
    if (s.join() === ids.join()) s = [...s].reverse();
    return s;
  });
  const [checked, setChecked] = useState<Record<string, "ok" | "bad">>({});
  const [done, setDone] = useState(false);
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  const textOf = (id: string) => fragments[Number(id.slice(1))];

  function onDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (over && active.id !== over.id) {
      setOrder((o) => arrayMove(o, o.indexOf(active.id as string), o.indexOf(over.id as string)));
      setChecked({});
    }
  }
  function check() {
    const res: Record<string, "ok" | "bad"> = {};
    let allOk = true;
    order.forEach((id, i) => { const ok = id === `f${i}`; res[id] = ok ? "ok" : "bad"; if (!ok) allOk = false; });
    setChecked(res);
    if (allOk) { setDone(true); setTimeout(onSolved, 700); }
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-ink/80">Mảnh tài liệu bị xé rời. Kéo–thả để ghép lại đúng thứ tự, rồi nhấn “Ghép lại”.</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {order.map((id) => <FragRow key={id} id={id} text={textOf(id)} status={checked[id]} />)}
          </div>
        </SortableContext>
      </DndContext>
      {done ? (
        <p className="flex items-center gap-1 font-semibold text-teletype"><CheckCircle2 className="h-4 w-4" /> Đã khôi phục tài liệu!</p>
      ) : (
        <Button size="sm" onClick={check}>Ghép lại</Button>
      )}
    </div>
  );
}

// ============ Mini-game 2: KÉT MÃ SỐ ============
function DialLock({ lock, onSolved }: { lock: { digits: number; code: number; hint: string }; onSolved: () => void }) {
  const target = String(lock.code).padStart(lock.digits, "0").split("").map(Number);
  const [dials, setDials] = useState<number[]>(() => Array(lock.digits).fill(0));
  const [msg, setMsg] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const bump = (i: number, d: number) => { if (open) return; setMsg(null); setDials((a) => a.map((v, k) => (k === i ? (v + d + 10) % 10 : v))); };

  function tryOpen() {
    if (dials.join() === target.join()) { setOpen(true); setTimeout(onSolved, 700); }
    else setMsg("Sai mã — chưa mở được. Đọc lại manh mối và thử dò tiếp.");
  }
  return (
    <div className="space-y-3">
      <p className="text-sm text-ink/80">Két hồ sơ mật bị khóa. Dùng manh mối để dò đúng mã số rồi mở khóa.</p>
      <div className="rounded border-2 border-folder/50 bg-[#efe4cf] p-3">
        <p className="mb-2 text-xs font-semibold text-stamp">MANH MỐI: {lock.hint}</p>
        <div className="flex items-center justify-center gap-3">
          {dials.map((v, i) => (
            <div key={i} className="flex flex-col items-center">
              <button onClick={() => bump(i, +1)} className="text-ink/60 hover:text-ink"><ChevronUp className="h-5 w-5" /></button>
              <div className="my-1 flex h-12 w-10 items-center justify-center rounded bg-ink font-mono text-2xl font-bold text-[#f4e4cf]">{v}</div>
              <button onClick={() => bump(i, -1)} className="text-ink/60 hover:text-ink"><ChevronDown className="h-5 w-5" /></button>
            </div>
          ))}
        </div>
      </div>
      {msg && <p className="text-sm font-semibold text-destructive">{msg}</p>}
      {open ? (
        <p className="flex items-center gap-1 font-semibold text-teletype"><Unlock className="h-4 w-4" /> Mở khóa thành công!</p>
      ) : (
        <Button size="sm" onClick={tryOpen}><Lock className="mr-1 h-4 w-4" /> Mở khóa</Button>
      )}
    </div>
  );
}

// ============ Modal điều phối ============
export function EvidencePuzzle({ evidence, onSolved, onCancel }: { evidence: Evidence; onSolved: () => void; onCancel: () => void }) {
  const lock = LOCKS[evidence.id];
  const kind = lock ? "lock" : "reassemble";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" onClick={onCancel}>
      <div className="paper w-full max-w-lg rounded-lg border-2 border-folder/70 p-5" onClick={(e) => e.stopPropagation()}>
        <div className="mb-2 flex items-center justify-between">
          <Badge variant="classified">
            {kind === "lock" ? <><Lock className="mr-1 h-3 w-3" />Két mã số</> : <><Search className="mr-1 h-3 w-3" />Ghép mảnh hồ sơ</>}
          </Badge>
          <span className="font-mono text-[10px] text-stamp">{evidence.source}</span>
        </div>
        <p className="mt-1 text-sm font-semibold text-ink/70">Hồ sơ mật — chưa giải mã. Hoàn thành thử thách để lập chứng cứ.</p>
        <div className="my-3 h-px bg-folder/40" />
        {kind === "lock"
          ? <DialLock lock={lock!} onSolved={onSolved} />
          : <Reassemble evidence={evidence} onSolved={onSolved} />}
        <div className="mt-3 flex items-center justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={onCancel}><RotateCcw className="mr-1 h-3 w-3" /> Đóng</Button>
        </div>
      </div>
    </div>
  );
}
