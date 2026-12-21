import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface LoadingScreenProps {
  logoSrc?: string;
  brandName: string;
  logo?: ReactNode;
  minDurationMs?: number;
  maxDurationMs?: number;
  accentColor?: string;
  className?: string;
  onFinish?: () => void;
}

export function LoadingScreen({
  logoSrc,
  brandName,
  logo,
  minDurationMs = 900,
  maxDurationMs = 2500,
  accentColor = "#a78bfa",
  className,
  onFinish,
}: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [imgError, setImgError] = useState(false);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  useEffect(() => {
    const start = performance.now();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let closed = false;
    let minTimer: ReturnType<typeof setTimeout> | undefined;

    const finish = () => {
      if (closed) return;
      closed = true;
      document.body.style.overflow = prevOverflow;
      setVisible(false);
      onFinishRef.current?.();
    };

    const scheduleFinish = () => {
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, minDurationMs - elapsed);
      if (minTimer !== undefined) clearTimeout(minTimer);
      minTimer = setTimeout(finish, remaining);
    };

    if (document.readyState === "complete") {
      scheduleFinish();
    } else {
      window.addEventListener("load", scheduleFinish, { once: true });
    }

    const failSafe = setTimeout(finish, maxDurationMs);

    return () => {
      window.removeEventListener("load", scheduleFinish);
      if (minTimer !== undefined) clearTimeout(minTimer);
      clearTimeout(failSafe);
      document.body.style.overflow = prevOverflow;
    };
  }, [minDurationMs, maxDurationMs]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`Carregando ${brandName}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-zinc-950 px-6 text-white",
            className
          )}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            {logo ? (
              logo
            ) : logoSrc && !imgError ? (
              <img
                src={logoSrc}
                alt={brandName}
                onError={() => setImgError(true)}
                className="h-16 w-auto max-w-[200px] rounded-2xl object-contain sm:h-20"
              />
            ) : (
              <span className="text-center text-2xl font-bold tracking-[0.2em] sm:text-3xl">
                {brandName}
              </span>
            )}
          </motion.div>

          <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{
                duration: Math.max(0.5, Math.min(minDurationMs, maxDurationMs) / 1000),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full w-full rounded-full"
              style={{ backgroundColor: accentColor }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
