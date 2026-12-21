import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/** A button that leans toward the cursor and springs back when it leaves. */
export function MagneticButton({ children, className, strength = 0.35, onClick }: { children: ReactNode; className?: string; strength?: number; onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.4 });
  function move(e: React.PointerEvent) {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }
  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onPointerMove={move}
      onPointerLeave={() => { x.set(0); y.set(0); }}
      style={{ x, y }}
      whileTap={{ scale: 0.96 }}
      className={cn("rounded-full bg-white px-8 py-4 text-sm font-semibold text-zinc-950 shadow-[0_10px_40px_-10px_rgba(255,255,255,0.4)]", className)}
    >
      {children}
    </motion.button>
  );
}
