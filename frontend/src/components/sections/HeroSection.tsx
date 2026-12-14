import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Cta, HomepageSection } from "@/data/types";
import { Img, Button, Container } from "@/components/ui/primitives";
import { cn } from "@/utils/cn";

interface Slide { id: string; kind: "scene" | "image"; scene?: "pc" | "gpu"; image?: string; eyebrow?: string; title: string; text?: string; cta?: Cta; cta2?: Cta }

export function HeroSection({ section }: { section: HomepageSection }) {
  const slides: Slide[] = section.content?.slides ?? [];
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const n = slides.length;
  useEffect(() => {
    if (hover || n < 2) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % n), 7500);
    return () => window.clearInterval(t);
  }, [hover, n]);
  if (!n) return null;

  return (
    <section id={section.id} className="relative bg-bg" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="relative h-[640px] overflow-hidden md:h-[560px]">
        {slides.map((s, idx) => {
          const active = idx === i;
          return (
            <div key={s.id} aria-hidden={!active} className={cn("absolute inset-0 transition-opacity duration-700", active ? "opacity-100" : "pointer-events-none opacity-0")}>
              <>
                <Img src={s.image ?? "gaming-systems/gs-led-fans.jpg"} className="absolute inset-0" eager={idx === 0} />
                <div className="absolute inset-0 bg-gradient-to-l from-bg via-bg/75 to-bg/10 md:via-bg/55" />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-transparent to-transparent" />
              </>
              <Container className="pointer-events-none relative flex h-full items-start pt-10 md:items-center md:pt-0">
                <div className={cn("max-w-xl", active && "fade-up")}>
                  {s.eyebrow && <span className="mb-3 inline-block rounded-full border border-accent/50 bg-accent/15 px-3 py-1 text-xs font-bold text-highlight">{s.eyebrow}</span>}
                  <h1 className="text-[28px] font-black leading-[1.35] md:text-5xl md:leading-[1.3]">{s.title}</h1>
                  {s.text && <p className="mt-3 text-sm leading-7 text-text/80 md:mt-4 md:text-base md:leading-8">{s.text}</p>}
                  <div className="pointer-events-auto mt-5 flex flex-wrap gap-3 md:mt-7">
                    {s.cta && <Button to={s.cta.href}>{s.cta.label}</Button>}
                    {s.cta2 && <Button to={s.cta2.href} variant="ghost">{s.cta2.label}</Button>}
                  </div>
                </div>
              </Container>
            </div>
          );
        })}
        <button aria-label="قبلی" onClick={() => setI((i - 1 + n) % n)} className="absolute right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-bg/60 backdrop-blur hover:bg-accent md:flex"><ChevronRight /></button>
        <button aria-label="بعدی" onClick={() => setI((i + 1) % n)} className="absolute left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-bg/60 backdrop-blur hover:bg-accent md:flex"><ChevronLeft /></button>
        <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-2">
          {slides.map((s, idx) => <button key={s.id} aria-label={`اسلاید ${idx + 1}`} onClick={() => setI(idx)} className={cn("h-2 rounded-full transition-all", idx === i ? "w-8 grad-accent" : "w-2 bg-white/35")} />)}
        </div>
      </div>
    </section>
  );
}
