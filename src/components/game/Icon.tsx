"use client";
import * as Lucide from "lucide-react";
import type { LucideProps } from "lucide-react";
/** Render a lucide icon by name (falls back to a dot). */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = (Lucide as unknown as Record<string, React.ComponentType<LucideProps>>)[name] || Lucide.Circle;
  return <C {...props} />;
}
