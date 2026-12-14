import { useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { resolveAsset } from "@/lib/assets";
import { Link } from "@/lib/router";
import { cn } from "@/utils/cn";
import type { Cta, SectionBackground } from "@/data/types";

/** Lazy image resolving data-layer asset keys. Always object-cover inside a fixed-aspect parent. */
export function Img({ src, alt = "", className, eager }: { src?: string; alt?: string; className?: string; eager?: boolean }) {
  return (
    <img
      src={resolveAsset(src)} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

export type Tone = "dark" | "light";
export const bgClass: Record<SectionBackground, string> = {
  dark: "bg-bg2 text-text",
  darker: "bg-bg text-text",
  surface: "bg-[linear-gradient(180deg,#1a1030,#21143a)] text-text",
  paper: "bg-paper text-ink",
  gradient: "bg-[radial-gradient(ellipse_at_top_right,#3a1a7a,#0b0818_70%)] text-text",
};
export const toneOf = (b: SectionBackground): Tone => (b === "paper" ? "light" : "dark");

export function Button({ to, onClick, children, variant = "primary", className, type }: {
  to?: string; onClick?: () => void; children: ReactNode; variant?: "primary" | "ghost" | "light" | "outline"; className?: string; type?: "button" | "submit";
}) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition active:scale-[.98]",
    variant === "primary" && "grad-accent text-white shadow-[0_8px_24px_-8px_rgba(120,59,255,.7)] hover:brightness-110",
    variant === "ghost" && "border border-white/25 text-white hover:bg-white/10",
    variant === "light" && "bg-white text-ink hover:bg-highlight",
    variant === "outline" && "border border-accent text-accent hover:bg-accent hover:text-white",
    className,
  );
  return to ? <Link to={to} className={cls}>{children}</Link> : <button type={type ?? "button"} onClick={onClick} className={cls}>{children}</button>;
}

export function SectionHead({ title, subtitle, cta, tone, className }: { title?: string; subtitle?: string; cta?: Cta; tone: Tone; className?: string }) {
  if (!title) return null;
  return (
    <div className={cn("mb-5 flex items-end justify-between gap-4 md:mb-7", className)}>
      <div className="flex items-stretch gap-3">
        <span className="w-1 rounded-full grad-accent" />
        <div>
          <h2 className="text-xl font-extrabold leading-snug md:text-2xl">{title}</h2>
          {subtitle && <p className={cn("mt-1 text-xs md:text-sm", tone === "light" ? "text-ink2" : "text-muted")}>{subtitle}</p>}
        </div>
      </div>
      {cta && (
        <Link to={cta.href} className={cn("hidden shrink-0 items-center gap-1 text-sm font-bold sm:inline-flex", tone === "light" ? "text-accent hover:text-accent2" : "text-highlight hover:text-white")}>
          {cta.label} <ArrowLeft size={16} />
        </Link>
      )}
    </div>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1320px] px-4 md:px-6", className)}>{children}</div>;
}

/** Swipeable horizontal carousel (native scroll-snap) with desktop arrows. RTL-aware. */
export function Carousel({ children, tone = "light", className, itemClass }: { children: ReactNode[]; tone?: Tone; className?: string; itemClass?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) => {
    const el = ref.current; if (!el) return;
    el.scrollBy({ left: -dir * el.clientWidth * 0.8, behavior: "smooth" }); // RTL: "next" = negative scrollLeft
  };
  const arrow = cn(
    "absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition md:flex",
    tone === "light" ? "bg-white text-ink hover:bg-accent hover:text-white" : "bg-surface text-white hover:bg-accent",
  );
  return (
    <div className={cn("relative", className)}>
      <button aria-label="قبلی" onClick={() => go(-1)} className={cn(arrow, "-right-3")}><ChevronRight size={20} /></button>
      <button aria-label="بعدی" onClick={() => go(1)} className={cn(arrow, "-left-3")}><ChevronLeft size={20} /></button>
      <div ref={ref} className="snap-row no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:gap-4 md:px-0">
        {children.map((c, i) => <div key={i} className={cn("shrink-0", itemClass ?? "w-[186px] sm:w-[220px] lg:w-[236px]")}>{c}</div>)}
      </div>
    </div>
  );
}
