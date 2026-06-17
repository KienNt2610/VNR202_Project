"use client";
import { cn } from "@/lib/utils";
import { SmartImg } from "@/components/game/SmartImg";
import { bgCandidates } from "@/lib/assets";

/** Scene background. Renders user raster art if present, else bundled SVG, else gradient. */
export function SceneBackground({ bgKey, className, children }: { bgKey?: string; className?: string; children?: React.ReactNode }) {
  const cands = bgCandidates(bgKey);
  return (
    <div className={cn("relative overflow-hidden", className)}
      style={!cands.length ? { backgroundImage: "radial-gradient(120% 120% at 30% 0%, #3a2f22 0%, #1b1611 55%, #0d0a07 100%)", backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
      {cands.length > 0 && (
        <div className="absolute inset-0">
          <SmartImg candidates={cands} alt="scene" cover />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(16,10,5,0.55), rgba(16,10,5,0.05))" }} />
        </div>
      )}
      <div className="relative h-full w-full">{children}</div>
    </div>
  );
}
