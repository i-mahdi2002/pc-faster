import { useMemo, useState, type ReactNode } from "react";
import { Search, SlidersHorizontal, ChevronDown, X, RotateCcw } from "lucide-react";
import type { Product } from "@/data/types";
import { ProductCard } from "@/components/ui/ProductCard";
import { finalPrice, faNum } from "@/lib/format";
import { cn } from "@/utils/cn";

const brandLabels: Record<string, string> = { ASUS: "ایسوس", MSI: "ام‌اس‌آی", GIGABYTE: "گیگابایت", ZOTAC: "زوتک", PALIT: "پالیت", EVGA: "ای‌وی‌جی‌ای", AMD: "ای‌ام‌دی", INTEL: "اینتل", XPG: "ایکس‌پی‌جی", SEAGATE: "سیگیت", "PC FASTER": "پی‌سی فستر", DeepCool: "دیپ‌کول", SAMSUNG: "سامسونگ", DELL: "دل", LG: "ال‌جی", ACER: "ایسر", RAZER: "ریزر", LOGITECH: "لاجیتک", CORSAIR: "کورسیر", ASTRO: "استرو", TONOR: "تونور", MAONO: "مائونو", HYTE: "هایت" };
const brandLabel = (brand: string) => brandLabels[brand] ?? brand;

/** Shared catalog experience for curated purchasable pages (gaming, workstation and special editions). */
export function FilterableProductGrid({ products }: { products: Product[] }) {
  const [brands, setBrands] = useState<string[]>([]);
  const [brandQuery, setBrandQuery] = useState("");
  const [query, setQuery] = useState("");
  const [stockOnly, setStockOnly] = useState(false);
  const [discountOnly, setDiscountOnly] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sort, setSort] = useState("default");
  const [specFilters, setSpecFilters] = useState<string[]>([]);
  const [expanded, setExpanded] = useState(["brand", "price"]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const maxAvailablePrice = Math.max(1, ...products.map(finalPrice));
  const priceLimit = maxPrice ?? maxAvailablePrice;
  const priceFloor = Math.min(minPrice, priceLimit);
  const brandOptions = useMemo(() => Array.from(new Set(products.map(p => p.brand))).sort(), [products]);
  const facetMap = new Map<string, Set<string>>();
  products.forEach(p => p.specs.forEach(s => { if (!facetMap.has(s.label)) facetMap.set(s.label, new Set()); facetMap.get(s.label)!.add(s.value); }));
  const facets = Array.from(facetMap.entries()).filter(([, values]) => values.size > 1).slice(0, 6).map(([label, values]) => ({ label, options: Array.from(values).sort() }));
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = products.filter(p => (!brands.length || brands.includes(p.brand))
      && (!q || `${p.name} ${p.model} ${p.brand}`.toLowerCase().includes(q))
      && finalPrice(p) >= priceFloor && finalPrice(p) <= priceLimit
      && (!stockOnly || p.availability !== "out-of-stock")
      && (!discountOnly || !!p.discountPercent)
      && specFilters.every(f => p.specs.some(s => `${s.label}: ${s.value}` === f)));
    return rows.sort((a,b) => sort === "cheap" ? finalPrice(a)-finalPrice(b) : sort === "expensive" ? finalPrice(b)-finalPrice(a) : sort === "discount" ? (b.discountPercent??0)-(a.discountPercent??0) : 0);
  }, [products, brands, query, stockOnly, discountOnly, minPrice, maxPrice, sort, specFilters, priceFloor, priceLimit]);
  const activeCount = brands.length + Number(stockOnly) + Number(discountOnly) + specFilters.length + Number(priceFloor > 0 || priceLimit < maxAvailablePrice);
  const reset = () => { setBrands([]); setBrandQuery(""); setQuery(""); setStockOnly(false); setDiscountOnly(false); setMinPrice(0); setMaxPrice(null); setSort("default"); setSpecFilters([]); };
  const toggle = (id: string) => setExpanded(v => v.includes(id) ? v.filter(x => x !== id) : [...v, id]);
  const Facet = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => <section className="border-b border-[#ececf0] py-4"><button onClick={() => toggle(id)} className="flex w-full items-center justify-between text-right text-[13px] font-extrabold text-[#252431]"><span>{title}</span><ChevronDown size={16} className={cn("transition", expanded.includes(id) && "rotate-180")}/></button>{expanded.includes(id) && <div className="mt-3">{children}</div>}</section>;
  const Filters = <div>
    <Facet id="search" title="جستجو در محصولات"><div className="relative"><Search size={14} className="absolute right-3 top-3 text-[#888]"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="نام محصول یا مدل..." className="h-10 w-full rounded-lg border border-[#dedee4] bg-white pr-9 pl-3 text-xs text-black"/></div></Facet>
    <Facet id="brand" title="برند"><div className="relative mb-2"><Search size={14} className="absolute right-3 top-3 text-[#888]"/><input value={brandQuery} onChange={e=>setBrandQuery(e.target.value)} placeholder="جستجو برند ..." className="h-10 w-full rounded-lg border border-[#dedee4] bg-white pr-9 pl-3 text-xs text-black"/>{brandQuery&&<button onClick={()=>setBrandQuery("")} aria-label="پاک کردن جستجو" className="absolute left-3 top-3 text-[#777]"><X size={14}/></button>}</div><div className="max-h-52 overflow-y-auto">{brandOptions.filter(b=>b.toLowerCase().includes(brandQuery.toLowerCase())).map(b=><label key={b} className="brand-filter-row flex min-h-11 cursor-pointer items-center justify-between gap-3 border-b border-[#f0f0f2] px-2 text-xs hover:bg-[#f8faff]"><span className="flex items-center gap-3"><input type="checkbox" className="pcf-check" checked={brands.includes(b)} onChange={()=>setBrands(v=>v.includes(b)?v.filter(x=>x!==b):[...v,b])}/><b className="text-[13px] font-extrabold text-black">{brandLabel(b)}</b></span><span dir="ltr" className="text-[11px] text-[#777]">{b}</span></label>)}</div></Facet>
    <Facet id="price" title="محدوده قیمت"><div className="grid grid-cols-2 gap-2"><label className="text-[11px] text-[#777]">از <span className="mt-1 flex items-center gap-1 rounded-lg border border-[#e4e4e8] px-2"><input aria-label="حداقل قیمت" type="number" min="0" max={priceLimit} value={minPrice||""} onChange={e=>setMinPrice(Math.max(0,Math.min(Number(e.target.value)||0,priceLimit)))} className="h-9 w-full min-w-0 border-0 bg-transparent p-0 text-left text-xs font-bold text-black" placeholder="۰"/><small>تومان</small></span></label><label className="text-[11px] text-[#777]">تا <span className="mt-1 flex items-center gap-1 rounded-lg border border-[#e4e4e8] px-2"><input aria-label="حداکثر قیمت" type="number" min={minPrice} max={maxAvailablePrice} value={priceLimit} onChange={e=>setMaxPrice(Math.max(minPrice,Math.min(Number(e.target.value)||0,maxAvailablePrice)))} className="h-9 w-full min-w-0 border-0 bg-transparent p-0 text-left text-xs font-extrabold text-black"/></span></label></div><div className="price-range-wrap mt-5"><div className="price-range-track"/><div className="price-range-fill" style={{right:`${priceFloor/maxAvailablePrice*100}%`,left:`${100-priceLimit/maxAvailablePrice*100}%`}}/><input aria-label="حداقل قیمت" type="range" min="0" max={maxAvailablePrice} step={Math.max(1,Math.round(maxAvailablePrice/300))} value={priceFloor} onChange={e=>setMinPrice(Math.min(+e.target.value,priceLimit))}/><input aria-label="حداکثر قیمت" type="range" min="0" max={maxAvailablePrice} step={Math.max(1,Math.round(maxAvailablePrice/300))} value={priceLimit} onChange={e=>setMaxPrice(Math.max(+e.target.value,priceFloor))}/></div><div className="mt-2 flex justify-between text-[10px] text-[#777]"><span>ارزان‌ترین</span><span>گران‌ترین</span></div></Facet>
    {facets.map(f=><Facet key={f.label} id={f.label} title={f.label}><div className="max-h-40 space-y-2 overflow-y-auto">{f.options.map(value=>{const key=`${f.label}: ${value}`;return <label key={key} className="flex cursor-pointer items-center gap-2 text-[11px] text-[#333]"><input type="checkbox" className="pcf-check" checked={specFilters.includes(key)} onChange={()=>setSpecFilters(v=>v.includes(key)?v.filter(x=>x!==key):[...v,key])}/>{value}</label>})}</div></Facet>)}
    <Facet id="availability" title="وضعیت کالا"><div className="space-y-3"><label className="flex cursor-pointer items-center justify-between text-xs text-[#333]"><span>فقط کالاهای موجود</span><input type="checkbox" className="pcf-check" checked={stockOnly} onChange={e=>setStockOnly(e.target.checked)}/></label><label className="flex cursor-pointer items-center justify-between text-xs text-[#333]"><span>فقط کالاهای تخفیف‌دار</span><input type="checkbox" className="pcf-check" checked={discountOnly} onChange={e=>setDiscountOnly(e.target.checked)}/></label></div></Facet>
  </div>;
  return <section className="mt-5">
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e3e4ea] bg-white p-3"><div className="flex items-center gap-2 text-xs font-bold text-[#333]"><SlidersHorizontal size={15}/>مرتب‌سازی</div><div className="flex flex-wrap items-center gap-2">{[{id:"default",label:"مرتبط‌ترین"},{id:"cheap",label:"ارزان‌ترین"},{id:"expensive",label:"گران‌ترین"},{id:"discount",label:"بیشترین تخفیف"}].map(o=><button key={o.id} onClick={()=>setSort(o.id)} className={cn("rounded-lg px-3 py-2 text-[11px] transition",sort===o.id?"bg-[#f1edff] font-extrabold text-accent":"text-[#666] hover:bg-[#f5f5f7]")}>{o.label}</button>)}</div><span className="text-[11px] text-[#777]">{faNum(visible.length)} کالا</span></div>
    <div className="grid items-start gap-4 lg:grid-cols-[250px_minmax(0,1fr)]"><aside className="hidden rounded-xl border border-[#e5e5e9] bg-white px-4 lg:block"><div className="flex items-center justify-between border-b border-[#ececf0] py-4"><b className="text-sm text-[#252431]">فیلترها</b><button onClick={reset} className="text-[11px] font-bold text-[#ef4056]">حذف همه</button></div>{Filters}</aside><div className="min-w-0"><div className="mb-3 flex items-center justify-between text-xs text-[#666] lg:hidden"><button onClick={()=>setFiltersOpen(true)} className="flex items-center gap-2 rounded-lg border border-[#e3e4ea] bg-white px-3 py-2 font-bold"><SlidersHorizontal size={14}/> فیلتر محصولات {activeCount>0&&<span className="rounded-full bg-[#ef4056] px-1.5 text-white">{faNum(activeCount)}</span>}</button><button onClick={reset} className="font-bold text-[#ef4056]">پاک‌کردن فیلترها</button></div>{activeCount>0&&<div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] text-[#555]">{brands.map(b=><button key={b} onClick={()=>setBrands(v=>v.filter(x=>x!==b))} className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#e5e5e9]">{b} <X size={10} className="inline"/></button>)}<button onClick={reset} className="font-bold text-[#ef4056]"><RotateCcw size={11} className="inline"/> پاک‌کردن همه</button></div>}{visible.length?<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">{visible.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="rounded-xl border border-[#e3e4ea] bg-white p-10 text-center text-sm text-[#666]">محصولی با این فیلترها پیدا نشد.</div>}</div></div>
  </section>;
}
