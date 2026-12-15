import { Heart, GitCompareArrows, ShoppingCart } from "lucide-react";
import type { Product } from "@/data/types";
import { Img, type Tone } from "./primitives";
import { Link } from "@/lib/router";
import { useStore } from "@/lib/store";
import { availabilityLabel, faNum, finalPrice } from "@/lib/format";
import { cn } from "@/utils/cn";

const dot: Record<Product["availability"], string> = {
  "in-stock": "bg-emerald-500", "low-stock": "bg-amber-500", "out-of-stock": "bg-rose-500", preorder: "bg-violet-500",
};

/** Reusable product card. Pure presentational: data in via props, actions via the shopper store. */
export function ProductCard({ product: p, tone = "light", currency = "تومان" }: { product: Product; tone?: Tone; currency?: string }) {
  const { wishlist, compare, toggleWishlist, toggleCompare, addToCart } = useStore();
  void tone;
  const light = true;
  const fav = wishlist.includes(p.id), cmp = compare.includes(p.id);
  const price = finalPrice(p);
  const out = p.availability === "out-of-stock";
  const iconBtn = (active: boolean) => cn(
    "flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur transition",
    active ? "border-accent bg-accent text-white" : light ? "border-paperline bg-white/90 text-ink2 hover:text-accent" : "border-line bg-bg/70 text-muted hover:text-white",
  );
  return (
    <article className={cn(
      "product-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-white text-ink transition hover:-translate-y-0.5 hover:shadow-xl",
      light ? "border-paperline hover:shadow-accent/15" : "border-line hover:shadow-black/20",
    )}>
      <div className={cn("relative aspect-square overflow-hidden", "bg-white")}>
        <Link to={`/product/${p.id}`} className="block h-full">
          <Img src={p.image} alt={p.name} className={cn("transition duration-500 group-hover:scale-105", out && "opacity-50 grayscale")} />
        </Link>
        {!!p.discountPercent && (
          <span className="discount-badge absolute right-2 top-2 rounded-lg px-2 py-0.5 text-xs font-extrabold text-white shadow">{faNum(p.discountPercent)}٪</span>
        )}
        {p.tags.includes("new") && !p.discountPercent && (
          <span className="absolute right-2 top-2 rounded-lg bg-ink/80 px-2 py-0.5 text-[11px] font-bold text-highlight">جدید</span>
        )}
        <div className="absolute left-2 top-2 flex flex-col gap-1.5">
          <button aria-label="علاقه‌مندی" aria-pressed={fav} onClick={() => toggleWishlist(p.id)} className={iconBtn(fav)}><Heart size={15} fill={fav ? "currentColor" : "none"} /></button>
          <button aria-label="مقایسه" aria-pressed={cmp} onClick={() => toggleCompare(p.id)} className={iconBtn(cmp)}><GitCompareArrows size={15} /></button>
        </div>

      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-3">
        {p.tags.includes("featured") && <span className="inline-flex w-fit max-w-full items-center rounded-lg border border-[#f1d5a7] bg-[#fff8e9] px-2.5 py-1 text-[10px] font-extrabold text-[#9a6100]">پیشنهاد ویژه</span>}
        <div className="flex items-center justify-between text-[11px]">
          <span className={cn("font-bold uppercase tracking-wide", light ? "text-black" : "text-highlight")} dir="ltr">{p.brand}</span>
          <span className={cn("truncate", light ? "text-ink2" : "text-muted")} dir="ltr">{p.model}</span>
        </div>
        <Link to={`/product/${p.id}`} className={cn("line-clamp-2 min-h-[2.6rem] text-[13px] font-bold leading-[1.35rem] hover:text-accent", light ? "text-black" : "text-text")}>{p.name}</Link>
        <div className="flex items-center gap-1.5 text-[11px]">
          <span className={cn("h-2 w-2 rounded-full", dot[p.availability])} />
          <span className={light ? "text-ink2" : "text-muted"}>{availabilityLabel[p.availability]}</span>
        </div>
        <div className="mt-auto pt-1">
          <div className="h-4 text-xs">
            {!!p.discountPercent && <span className={cn("line-through", light ? "text-ink2/70" : "text-muted/70")}>{faNum(p.price)}</span>}
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-[17px] font-extrabold">{out ? "—" : faNum(price)}</span>
            {!out && <span className={cn("text-[11px]", light ? "text-ink2" : "text-muted")}>{currency}</span>}
          </div>
        </div>
        <div className="mt-2 grid grid-cols-[1fr_auto] gap-2">
          <button
            disabled={out} onClick={() => addToCart(p.id)} title={out ? "ناموجود" : "افزودن به سبد خرید"}
            className={cn("product-card-add commerce-cta flex min-h-10 min-w-0 items-center justify-center gap-2 rounded-xl px-2 py-2 text-[12px] font-bold transition disabled:cursor-not-allowed disabled:opacity-40")}
          >
            <ShoppingCart size={16} className="shrink-0" /> <span className="product-card-add-label">{out ? "ناموجود" : "افزودن به سبد"}</span>
          </button>
          <Link to={`/product/${p.id}`} className="flex items-center justify-center rounded-xl border border-paperline px-3 text-[11px] font-bold text-ink2 transition hover:border-accent hover:text-accent">مشاهده</Link>
        </div>
      </div>
    </article>
  );
}
