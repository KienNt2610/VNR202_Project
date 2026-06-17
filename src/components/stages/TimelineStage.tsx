"use client";
import { useMemo, useState } from "react";
import { DndContext, closestCenter, PointerSensor, KeyboardSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { TIMELINE } from "@/content/history";
import { shuffle } from "@/lib/utils";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { POINTS } from "@/lib/constants";
import { GripVertical, CheckCircle2, XCircle } from "lucide-react";

function Row({ id, date, title, status }: { id: string; date: string; title: string; status?: "ok" | "bad" }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  return (
    <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`paper flex items-center gap-3 rounded-md border-2 p-3 ${isDragging ? "opacity-60" : ""} ${status === "ok" ? "border-teletype" : status === "bad" ? "border-destructive" : "border-folder/60"}`}>
      <button {...attributes} {...listeners} className="cursor-grab text-ink/50"><GripVertical className="h-5 w-5" /></button>
      <div className="flex-1">
        <div className="font-mono text-sm font-bold text-stamp">{date}</div>
        <div className="font-serif text-ink">{title}</div>
      </div>
      {status === "ok" && <CheckCircle2 className="h-5 w-5 text-teletype" />}
      {status === "bad" && <XCircle className="h-5 w-5 text-destructive" />}
    </div>
  );
}

export function TimelineStage({ onComplete }: { onComplete: () => void }) {
  const solution = useMemo(() => [...TIMELINE].sort((a, b) => a.sortKey - b.sortKey), []);
  const [order, setOrder] = useState(() => shuffle(TIMELINE).map((t) => t.id));
  const [checked, setChecked] = useState<Record<string, "ok" | "bad">>({});
  const [done, setDone] = useState(false);
  const { addScore, setTimelineCompleted, checkAchievements } = useGameStore();
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));

  function onDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (over && active.id !== over.id) {
      setOrder((o) => arrayMove(o, o.indexOf(active.id as string), o.indexOf(over.id as string)));
      setChecked({});
    }
  }
  function check() {
    const correctOrder = solution.map((s) => s.id);
    const result: Record<string, "ok" | "bad"> = {};
    let correct = 0;
    order.forEach((id, i) => { const ok = id === correctOrder[i]; result[id] = ok ? "ok" : "bad"; if (ok) correct++; });
    setChecked(result);
    addScore("history", POINTS.timelineCorrect * correct);
    if (correct === order.length) { setDone(true); setTimelineCompleted(); checkAchievements(); }
  }
  const byId = (id: string) => TIMELINE.find((t) => t.id === id)!;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Kéo–thả để sắp xếp các sự kiện theo đúng trình tự, rồi nhấn “Kiểm tra”.</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {order.map((id) => { const e = byId(id); return <Row key={id} id={id} date={e.date} title={e.title} status={checked[id]} />; })}
          </div>
        </SortableContext>
      </DndContext>
      <div className="flex gap-2">
        {!done && <Button onClick={check}>Kiểm tra</Button>}
        {!done && <Button variant="outline" onClick={() => { setOrder(shuffle(TIMELINE).map((t) => t.id)); setChecked({}); }}>Xáo lại</Button>}
        {done && <Button size="lg" onClick={onComplete}>Tiếp tục →</Button>}
      </div>
      {done && (
        <Card className="border-teletype"><CardContent className="pt-5">
          <p className="font-semibold text-teletype">✓ Chính xác! Dòng thời gian đã được sắp đúng.</p>
        </CardContent></Card>
      )}
    </div>
  );
}
