import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteHeaderProps {
  brandName: string;
  logoSrc?: string;
  logo?: ReactNode;
  links: NavLink[];
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  variant?: "dark" | "light";
  className?: string;
}

export function SiteHeader({
  brandName,
  logoSrc,
  logo,
  links,
  ctaLabel,
  ctaHref,
  onCtaClick,
  variant = "dark",
  className,
}: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isDark = variant === "dark";

  const barStyles = isDark
    ? scrolled
      ? "border-white/15 bg-zinc-950/90 text-white shadow-xl"
      : "border-white/10 bg-zinc-950/70 text-white"
    : scrolled
      ? "border-zinc-200 bg-white/95 text-zinc-950 shadow-lg"
      : "border-zinc-200/80 bg-white/80 text-zinc-950";

  const linkStyles = isDark
    ? "text-zinc-300 hover:text-white"
    : "text-zinc-600 hover:text-zinc-950";

  const ctaStyles = isDark
    ? "bg-white text-zinc-950 hover:bg-zinc-200"
    : "bg-zinc-950 text-white hover:bg-zinc-800";

  const mobileMenuStyles = isDark
    ? "border-white/10 bg-zinc-950/95 text-white"
    : "border-zinc-200 bg-white/95 text-zinc-950";

  const renderCta = (fullWidth = false) => {
    if (!ctaLabel) return null;
    const classes = cn(
      "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
      ctaStyles,
      fullWidth && "w-full"
    );
    if (ctaHref) {
      return (
        <a href={ctaHref} onClick={() => setOpen(false)} className={classes}>
          {ctaLabel}
        </a>
      );
    }
    return (
      <button
        type="button"
        onClick={() => {
          setOpen(false);
          onCtaClick?.();
        }}
        className={classes}
      >
        {ctaLabel}
      </button>
    );
  };

  return (
    <header className={cn("sticky top-0 z-40 px-4 pt-4 sm:px-6", className)}>
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border px-4 py-3 backdrop-blur-md transition-all duration-300 sm:px-6",
          barStyles
        )}
      >
        <a
          href="#inicio"
          className="flex min-w-0 items-center gap-2.5 font-bold tracking-wide"
          aria-label={brandName}
        >
          {logo ? (
            logo
          ) : logoSrc ? (
            <img
              src={logoSrc}
              alt={brandName}
              className="h-9 w-auto max-w-[140px] rounded-xl object-contain"
            />
          ) : (
            <span className="truncate text-base sm:text-lg">{brandName}</span>
          )}
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn("text-sm font-medium transition-colors", linkStyles)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">{renderCta()}</div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className={cn(
            "grid h-10 w-10 place-items-center rounded-xl border transition-colors md:hidden",
            isDark
              ? "border-white/15 hover:bg-white/10"
              : "border-zinc-200 hover:bg-zinc-100"
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Menu mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "mx-auto mt-2 max-w-6xl rounded-2xl border p-4 shadow-2xl backdrop-blur-md md:hidden",
              mobileMenuStyles
            )}
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    isDark ? "hover:bg-white/10" : "hover:bg-zinc-100"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </div>
            {ctaLabel && <div className="mt-3 pt-3">{renderCta(true)}</div>}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
