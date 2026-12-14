import type { ReactNode } from "react";
import { ArrowLeft, Check } from "lucide-react";
import type { Category, HomepageSection, Service } from "@/data/types";
import { Img, Container, SectionHead, bgClass, toneOf, Button } from "@/components/ui/primitives";
import { Link } from "@/lib/router";
import { Icon } from "@/lib/icons";
import { cn } from "@/utils/cn";

export function SectionShell({ section, children, noHead, className }: { section: HomepageSection; children: ReactNode; noHead?: boolean; className?: string }) {
  return (
    <section id={section.id} className={cn(
      "scroll-mt-28 py-10 lg:scroll-mt-40 md:py-14",
      bgClass[section.background],
      ["services", "workstation", "gaming", "custom-builds", "modding"].includes(section.id) && "preserve-dark-theme",
      className,
    )}>
      <Container>
        {!noHead && <SectionHead title={section.title} subtitle={section.subtitle} cta={section.cta} tone={toneOf(section.background)} />}
        {children}
      </Container>
    </section>
  );
}

/* ---------- B. Main category showcase ---------- */
export function CategoryShowcase({ section, categories }: { section: HomepageSection; categories: Category[] }) {
  const tiles: any[] = section.content?.tiles ?? [];
  const resolved = tiles.map((t) => {
    const c = t.categoryId ? categories.find((x) => x.id === t.categoryId) : undefined;
    return { ...t, title: t.title ?? c?.title, subtitle: t.subtitle ?? c?.subtitle, image: t.image ?? c?.image, href: t.href ?? `/shop?category=${c?.slug}` };
  });
  return (
    <section id={section.id} className="scroll-mt-28 bg-[#0b0b0c] py-10 text-white md:py-14 lg:scroll-mt-40">
      <Container>
        <div className="mb-8 flex items-center justify-between gap-4">
          <div><span className="mb-2 block text-[10px] font-bold tracking-[.24em] text-accent2">PC FASTER / EXPLORE</span><h2 className="text-xl font-black md:text-2xl">{section.title ?? "دسته‌بندی محصولات"}</h2><p className="mt-2 text-xs text-white/55 md:text-sm">{section.subtitle}</p></div>
          <Link to="/shop" className="hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-white/75 transition hover:border-accent hover:text-white sm:flex">همه محصولات <ArrowLeft size={15}/></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {resolved.slice(0, 6).map((t, i) => (
            <Link key={i} to={t.href} className="group relative mt-5 flex min-w-0 flex-col items-center rounded-xl bg-[#292929] px-3 pb-4 pt-0 text-center transition duration-300 hover:-translate-y-1 hover:bg-[#343434] hover:shadow-[0_14px_35px_-20px_rgba(134,81,245,.28)]">
              <div className="-mt-5 flex h-[142px] w-full items-center justify-center sm:h-[154px]"><Img src={t.image} alt={t.title} className="category-artwork h-full w-full object-contain drop-shadow-[0_12px_12px_rgba(0,0,0,.35)] transition duration-500 group-hover:scale-105"/></div>
              <h3 className="mt-1 text-sm font-extrabold text-white md:text-base">{t.title}</h3>
              <p className="mt-1 line-clamp-1 text-[10px] text-white/45">{t.subtitle}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- C. Services ---------- */
export function ServicesShowcase({ section, services }: { section: HomepageSection; services: Service[] }) {
  return (
    <SectionShell section={section}>
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-5">
        {services.map((s, i) => (
          <Link key={s.id} to={s.href} className={cn("group relative aspect-[3/4] overflow-hidden rounded-2xl border border-line", i === 0 && "col-span-2 aspect-[16/9] lg:col-span-1 lg:aspect-[3/4]")}>
            <Img src={s.image} className="transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0d3a] via-[#1a0d3a]/60 to-bg/10" />
            <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-accent/20" />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl grad-accent text-white shadow-lg"><Icon name={s.icon} size={20} /></span>
              <h3 className="text-sm font-extrabold md:text-base">{s.title}</h3>
              <p className="mt-1 line-clamp-3 text-[11px] leading-5 text-text/75 md:text-xs">{s.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}

/* ---------- D. Workstation / Gaming promo ---------- */
export function PromoFeature({ section }: { section: HomepageSection }) {
  const c = section.content ?? {};
  const gaming = section.id === "gaming";
  return (
    <SectionShell section={section} noHead>
      <div className={cn("grid items-center gap-8 lg:grid-cols-2 lg:gap-14", c.layout === "image-end" && "lg:[&>*:first-child]:order-2")}>
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[#100d17] shadow-2xl">
            {/* Keep product photography untouched in both themes; contrast belongs to the surrounding frame, not an image filter. */}
            <Img src={section.image} className="object-cover" />
            <div className="absolute bottom-4 right-4 flex gap-2">
              {(c.stats ?? []).map((s: any) => (
                <div key={s.label} className="rounded-xl border border-white/15 bg-bg/70 px-3 py-2 text-center backdrop-blur">
                  <div className="text-base font-black text-highlight" dir="ltr">{s.value}</div><div className="text-[10px] text-text/70">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <span className="text-xs font-extrabold tracking-[.35em] text-accent2" dir="ltr">{section.subtitle}</span>
          <h2 className="mt-3 text-3xl font-black leading-snug md:text-4xl">{section.title}</h2>
          <p className="mt-4 text-sm leading-8 text-text/75 md:text-base">{c.text}</p>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {(c.bullets ?? []).map((b: string) => (
              <li key={b} className="flex items-center gap-2.5 text-sm"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/25 text-highlight"><Check size={14} /></span>{b}</li>
            ))}
          </ul>
          {section.cta && <Button to={section.cta.href} className="mt-7">{section.cta.label}<ArrowLeft size={16} /></Button>}
        </div>
      </div>
    </SectionShell>
  );
}
