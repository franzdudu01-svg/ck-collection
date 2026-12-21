import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A dark button whose border has a beam of light running around it. */
export function BorderBeamButton({ children, className, onClick, color = "#a78bfa" }: { children: ReactNode; className?: string; onClick?: () => void; color?: string }) {
  return (
    <button type="button" onClick={onClick} className={cn("group relative inline-flex overflow-hidden rounded-xl p-px", className)}>
      <style>{`@keyframes beam-spin{to{transform:rotate(360deg)}}`}</style>
      <span aria-hidden className="absolute inset-[-200%] motion-safe:animate-[beam-spin_3s_linear_infinite]" style={{ background: `conic-gradient(from 90deg, transparent 0 75%, ${color} 90%, transparent 100%)` }} />
      <span className="relative inline-flex items-center gap-2 rounded-[11px] bg-zinc-950 px-6 py-3 text-sm font-medium text-white transition-colors group-hover:bg-zinc-900">{children}</span>
    </button>
  );
}
