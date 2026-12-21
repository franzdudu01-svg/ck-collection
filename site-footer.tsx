import type { ReactNode } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSocial {
  label: string;
  href: string;
}

export interface FooterContact {
  phone?: string;
  whatsappMessage?: string;
  email?: string;
  address?: string;
  hours?: string;
}

export interface SiteFooterProps {
  brandName: string;
  logoSrc?: string;
  logo?: ReactNode;
  tagline?: string;
  links?: FooterLink[];
  contact?: FooterContact;
  socials?: FooterSocial[];
  showCredit?: boolean;
  creditLabel?: string;
  creditHref?: string;
  variant?: "dark" | "light";
  className?: string;
}

function buildWhatsappUrl(phone: string, message = "Olá! Vim pelo site.") {
  const digits = phone.replace(/\D/g, "");
  const full = digits.length <= 11 ? `55${digits}` : digits;
  return `https://wa.me/${full}?text=${encodeURIComponent(message)}`;
}

export function SiteFooter({
  brandName,
  logoSrc,
  logo,
  tagline,
  links = [],
  contact,
  socials = [],
  showCredit = true,
  creditLabel = "Desenvolvido por E.DEV",
  creditHref = "https://wa.me/5547997062135",
  variant = "dark",
  className,
}: SiteFooterProps) {
  const isDark = variant === "dark";
  const year = new Date().getFullYear();

  const surface = isDark
    ? "border-white/10 bg-zinc-950 text-zinc-100"
    : "border-zinc-200 bg-zinc-50 text-zinc-900";
  const muted = isDark ? "text-zinc-400" : "text-zinc-600";
  const hoverText = isDark ? "hover:text-white" : "hover:text-zinc-950";
  const divider = isDark ? "border-white/10" : "border-zinc-200";
  const chip = isDark
    ? "border-white/10 bg-white/5 hover:bg-white/10"
    : "border-zinc-200 bg-white hover:bg-zinc-100";

  return (
    <footer className={cn("px-4 pb-6 pt-12 sm:px-6", className)}>
      <div
        className={cn(
          "mx-auto max-w-6xl rounded-3xl border px-6 py-10 sm:px-10 sm:py-12",
          surface
        )}
      >
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            {logo ? (
              logo
            ) : logoSrc ? (
              <img
                src={logoSrc}
                alt={brandName}
                className="h-10 w-auto max-w-[160px] rounded-xl object-contain"
              />
            ) : (
              <div className="text-xl font-bold tracking-wide">{brandName}</div>
            )}
            {tagline && (
              <p className={cn("max-w-sm text-sm leading-relaxed", muted)}>
                {tagline}
              </p>
            )}
            {socials.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {socials.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                      chip
                    )}
                  >
                    {s.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {links.length > 0 && (
            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold">Navegação</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={cn("transition-colors", muted, hoverText)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {contact && (
            <div className={links.length > 0 ? "md:col-span-4" : "md:col-span-7"}>
              <h3 className="text-sm font-semibold">Contato</h3>
              <ul className={cn("mt-4 space-y-3 text-sm", muted)}>
                {contact.phone && (
                  <li>
                    <a
                      href={buildWhatsappUrl(contact.phone, contact.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn("inline-flex items-center gap-2.5 transition-colors", hoverText)}
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      <span>{contact.phone}</span>
                    </a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className={cn("inline-flex items-center gap-2.5 break-all transition-colors", hoverText)}
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      <span>{contact.email}</span>
                    </a>
                  </li>
                )}
                {contact.address && (
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{contact.address}</span>
                  </li>
                )}
                {contact.hours && (
                  <li className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{contact.hours}</span>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <div
          className={cn(
            "mt-10 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between",
            divider,
            muted
          )}
        >
          <span>© {year} {brandName}. Todos os direitos reservados.</span>
          {showCredit && (
            <a
              href={creditHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("transition-colors", hoverText)}
            >
              {creditLabel}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
