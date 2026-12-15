import { ArrowLeft, Heart, GitCompareArrows, ShoppingCart, Hand } from "lucide-react";
import type { Category, GalleryItem, HomepageSection, Product } from "@/data/types";
import { Img, Carousel, Button, toneOf } from "@/components/ui/primitives";
import { ProductCard } from "@/components/ui/ProductCard";
import { HardwareScene } from "@/components/three/HardwareScene";
import { SectionShell } from "./SectionsA";
import { Link } from "@/lib/router";
import { useStore } from "@/lib/store";
import { Icon } from "@/lib/icons";
import { faNum, finalPrice } from "@/lib/format";
import { cn } from "@/utils/cn";

/* ---------- E. generic product carousel (new arrivals etc.) ---------- */
export function ProductCarouselSection({ section, products }: { section: HomepageSection; products: Product[] }) {
  const tone = toneOf(section.background);
  return (
    <SectionShell section={section}>
      <Carousel tone={tone}>{products.map((p) => <ProductCard key={p.id} product={p} tone={tone} />)}</Carousel>
    </SectionShell>
  );
}

/* ---------- F. Custom PC / special editions ---------- */
export function CustomBuilds({ section, products }: { section: HomepageSection; products: Product[] }) {
  const { addToCart, toggleWishlist, toggleCompare, wishlist, compare } = useStore();
  return (
    <SectionShell section={section} className="bg-[radial-gradient(ellipse_at_top,rgba(120,59,255,.18),transparent_60%)]">
      <div className="grid gap-3 md:gap-4 lg:auto-rows-[minmax(250px,1fr)] lg:grid-cols-4">
        {products.map((p, i) => {
          const big = i === 0, wide = i === 3;
          return (
            <article key={p.id} className={cn(
              "group relative min-h-[320px] overflow-hidden rounded-3xl border border-line bg-surface",
              big && "lg:col-span-2 lg:row-span-2", wide && "lg:col-span-2", !big && !wide && "lg:min-h-0",
            )}>
              <Link to={`/product/${p.id}`} className="absolute inset-0"><Img src={p.image} className="transition duration-700 group-hover:scale-105" /></Link>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent" />
              <div className="absolute right-4 top-4 flex gap-2">
                {p.edition && <span className="rounded-full border border-accent2/60 bg-bg/70 px-3 py-1 text-[11px] font-extrabold text-highlight backdrop-blur" dir="ltr">{p.edition}</span>}
                {!!p.discountPercent && <span className="discount-badge rounded-full px-2.5 py-1 text-[11px] font-extrabold text-white">{faNum(p.discountPercent)}٪ تخفیف</span>}
              </div>
              <div className="absolute left-4 top-4 flex flex-col gap-2">
                <button aria-label="علاقه‌مندی" onClick={() => toggleWishlist(p.id)} className={cn("flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur", wishlist.includes(p.id) ? "border-accent bg-accent" : "border-white/25 bg-bg/60")}><Heart size={16} /></button>
                <button aria-label="مقایسه" onClick={() => toggleCompare(p.id)} className={cn("flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur", compare.includes(p.id) ? "border-accent bg-accent" : "border-white/25 bg-bg/60")}><GitCompareArrows size={16} /></button>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className={cn("font-extrabold leading-7", big ? "text-xl md:text-2xl" : "text-base")}>{p.name}</h3>
                <div className={cn("mt-2 flex-wrap gap-1.5", big || wide ? "flex" : "hidden xl:flex")}>
                  {p.specs.slice(0, big ? 5 : 3).map((s) => <span key={s.label} className="rounded-md bg-white/10 px-2 py-1 text-[11px] text-text/85 backdrop-blur">{s.value}</span>)}
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <div>
                    {!!p.discountPercent && <div className="text-xs text-muted line-through">{faNum(p.price)}</div>}
                    <div className="text-lg font-black text-highlight">{faNum(finalPrice(p))} <span className="text-xs font-normal text-muted">تومان</span></div>
                  </div>
                  <button onClick={() => addToCart(p.id)} className="flex items-center gap-2 rounded-xl commerce-cta px-4 py-2.5 text-sm font-bold shadow-lg"><ShoppingCart size={16} />افزودن</button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}

/* ---------- Special hardware showcase (Three.js) ---------- */
export function Hardware3D({ section, products }: { section: HomepageSection; products: Product[] }) {
  const c = section.content ?? {};
  return (
    <SectionShell section={section} noHead>
      <div className="overflow-hidden rounded-[2rem] border border-line bg-[radial-gradient(ellipse_at_50%_120%,rgba(120,59,255,.35),transparent_60%),linear-gradient(180deg,#130e24,#0b0818)]">
        <div className="grid lg:grid-cols-[1fr_1.35fr]">
          <div className="flex flex-col justify-center p-6 md:p-10">
            <span className="text-xs font-extrabold tracking-[.35em] text-accent2" dir="ltr">{section.subtitle}</span>
            <h2 className="mt-3 text-2xl font-black leading-snug md:text-4xl">{section.title}</h2>
            <p className="mt-3 text-sm leading-8 text-text/75">{c.text}</p>
            <ul className="mt-5 space-y-2.5">
              {(c.hotspots ?? []).map((h: any, i: number) => (
                <li key={h.label} className="flex items-center gap-3 rounded-xl border border-line bg-bg/50 p-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg grad-accent text-sm font-black">{faNum(i + 1)}</span>
                  <div><p className="text-sm font-bold">{h.label}</p><p className="text-xs text-muted">{h.value}</p></div>
                </li>
              ))}
            </ul>
            {section.cta && <Button to={section.cta.href} className="mt-6 self-start">{section.cta.label}<ArrowLeft size={16} /></Button>}
          </div>
          <div className="relative min-h-[320px] md:min-h-[440px]">
            <HardwareScene variant={c.scene ?? "gpu"} interactive fallbackImage="products/gpu-3.jpg" className="absolute inset-0 cursor-grab active:cursor-grabbing" />
            <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-bg/70 px-3 py-1.5 text-xs text-muted backdrop-blur"><Hand size={14} />برای چرخاندن بکشید</div>
          </div>
        </div>
        {products.length > 0 && (
          <div className="grid grid-cols-1 gap-3 border-t border-line p-4 md:grid-cols-3 md:p-6">
            {products.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="flex items-center gap-3 rounded-2xl border border-line bg-surface/60 p-3 transition hover:border-accent">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl"><Img src={p.image} /></div>
                <div className="min-w-0"><p className="line-clamp-2 text-xs font-bold">{p.name}</p><p className="mt-1 text-sm font-black text-highlight">{faNum(finalPrice(p))} <span className="text-[10px] font-normal text-muted">تومان</span></p></div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </SectionShell>
  );
}

/* ---------- G. Case modding gallery (editorial mosaic) ---------- */
export function ModdingGallery({ section, items }: { section: HomepageSection; items: GalleryItem[] }) {
  return (
    <SectionShell section={section}>
      <div className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[170px] md:auto-rows-[190px] md:grid-cols-4 md:gap-4">
        {items.map((g) => (
          <Link key={g.id} to={g.href} className={cn(
            "group relative overflow-hidden rounded-2xl border border-line",
            g.size === "tall" && "row-span-2", g.size === "wide" && "col-span-2",
          )}>
            <Img src={g.image} className="transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-transparent to-transparent opacity-90" />
            <div className="absolute inset-0 bg-accent/0 transition group-hover:bg-accent/20" />
            <div className="absolute inset-x-0 bottom-0 translate-y-1 p-3.5 transition group-hover:translate-y-0 md:p-5">
              <h3 className={cn("font-extrabold", g.size === "normal" ? "text-sm" : "text-sm md:text-lg")}>{g.title}</h3>
              <p className="mt-0.5 line-clamp-1 text-[11px] text-highlight/90 md:text-xs">{g.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-2xl border border-line bg-surface/60 p-5 md:flex-row">
        <p className="text-center text-sm leading-7 text-text/80 md:text-right">پروژه کیس مادینگ یا واترکولینگ اختصاصی در ذهن دارید؟ طرح و بودجه را با تیم فنی در میان بگذارید.</p>
        {section.cta && <Button to={section.cta.href} className="shrink-0">{section.cta.label}</Button>}
      </div>
    </SectionShell>
  );
}

/* ---------- H. Monitors ---------- */
export function MonitorShowcase({ section, products }: { section: HomepageSection; products: Product[] }) {
  const c = section.content ?? {};
  return (
    <SectionShell section={section}>
      <div className="grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
        <Link to={section.cta?.href ?? "/shop?category=monitor"} className="group relative min-h-[220px] overflow-hidden rounded-3xl bg-bg lg:min-h-full">
          <Img src={section.image} className="transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a0d3a] via-[#1a0d3a]/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <h3 className="text-xl font-black leading-8">{c.bannerTitle}</h3>
            <p className="mt-1 text-xs text-white/75">{c.bannerText}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-bold text-ink">{section.cta?.label}<ArrowLeft size={15} /></span>
          </div>
        </Link>
        <div className="min-w-0"><Carousel itemClass="w-[186px] sm:w-[216px]">{products.map((p) => <ProductCard key={p.id} product={p} />)}</Carousel></div>
      </div>
    </SectionShell>
  );
}

/* ---------- I. Warranty / trust ---------- */
export function TrustSection({ section }: { section: HomepageSection }) {
  const items: any[] = section.content?.items ?? [];
  return (
    <SectionShell section={section}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 md:gap-4">
        {items.map((it, i) => (
          <div key={it.title} className={cn("group relative overflow-hidden rounded-2xl border border-line bg-bg/50 p-5 transition hover:border-accent", i === 0 && "sm:col-span-2 lg:col-span-1")}>
            <div className="absolute -left-8 -top-8 h-24 w-24 rounded-full bg-accent/20 blur-2xl transition group-hover:bg-accent/40" />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl grad-accent text-white shadow-lg"><Icon name={it.icon} size={24} /></span>
            <h3 className="relative mt-4 font-extrabold">{it.title}</h3>
            <p className="relative mt-2 text-xs leading-6 text-muted">{it.text}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}

/* ---------- J. Accessories ---------- */
export function AccessoriesSection({ section, products, categories }: { section: HomepageSection; products: Product[]; categories: Category[] }) {
  return (
    <SectionShell section={section}>
      <div className="mb-6 grid grid-cols-3 gap-3 md:grid-cols-5 md:gap-4">
        {categories.map((c, i) => (
          <Link key={c.id} to={`/shop?category=${c.slug}`} className={cn("group relative aspect-square overflow-hidden rounded-2xl bg-bg", i >= 3 && "md:col-span-1")}>
            <Img src={c.image} className="transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0d3a]/95 via-[#1a0d3a]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 p-2.5 text-white md:p-3.5"><Icon name={c.icon} size={16} className="shrink-0 text-highlight" /><span className="truncate text-xs font-extrabold md:text-sm">{c.title}</span></div>
          </Link>
        ))}
      </div>
      <Carousel>{products.map((p) => <ProductCard key={p.id} product={p} />)}</Carousel>
    </SectionShell>
  );
}
