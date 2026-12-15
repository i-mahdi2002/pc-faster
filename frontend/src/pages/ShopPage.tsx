import { useMemo, useState, type ReactNode } from "react";
import { SlidersHorizontal, X, ChevronLeft, ChevronDown, PackageCheck, Search, ArrowUpDown, RotateCcw } from "lucide-react";
import { dataProvider } from "@/data";
import { useRoute, Link } from "@/lib/router";
import { Container } from "@/components/ui/primitives";
import { ProductCard } from "@/components/ui/ProductCard";
import { PriceRangeFilter } from "@/components/ui/PriceRangeFilter";
import { faNum, finalPrice } from "@/lib/format";
import { cn } from "@/utils/cn";

const sorts = [
  { id: "default", label: "مرتبط‌ترین" }, { id: "popular", label: "پرفروش‌ترین" }, { id: "newest", label: "جدیدترین" },
  { id: "cheap", label: "ارزان‌ترین" }, { id: "expensive", label: "گران‌ترین" }, { id: "discount", label: "بیشترین تخفیف" },
];

const brandLabels: Record<string, string> = { ASUS: "ایسوس", MSI: "ام‌اس‌آی", GIGABYTE: "گیگابایت", ZOTAC: "زوتک", PALIT: "پالیت", EVGA: "ای‌وی‌جی‌ای", AMD: "ای‌ام‌دی", INTEL: "اینتل", XPG: "ایکس‌پی‌جی", SEAGATE: "سیگیت", "PC FASTER": "پی‌سی فستر", DeepCool: "دیپ‌کول", SAMSUNG: "سامسونگ", DELL: "دل", LG: "ال‌جی", ACER: "ایسر", RAZER: "ریزر", LOGITECH: "لاجیتک", CORSAIR: "کورسیر", ASTRO: "استرو", TONOR: "تونور", MAONO: "مائونو", HYTE: "هایت" };
const brandLabel = (brand: string) => brandLabels[brand] ?? brand;

export function ShopPage() {
  const { query, path } = useRoute();
  const cats = dataProvider.getCategories(), groups = dataProvider.getCategoryGroups();
  const pathSlug = path.startsWith("/category/") ? decodeURIComponent(path.split("/")[2] ?? "") : "";
  const catBySlug = cats.find((c) => c.slug === pathSlug || c.id === pathSlug);
  const catQ = catBySlug?.id ?? query.get("category"), groupQ = query.get("group"), q = (query.get("q") ?? "").trim().toLowerCase();
  const [sort, setSort] = useState(query.get("sort") ?? "default");
  const [brands, setBrands] = useState<string[]>([]), [onlyStock, setOnlyStock] = useState(false), [onlyDiscount, setOnlyDiscount] = useState(false), [specFilters, setSpecFilters] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<number>(0), [maxPrice, setMaxPrice] = useState<number | null>(null), [filtersOpen, setFiltersOpen] = useState(false), [filterSearch, setFilterSearch] = useState(""), [expanded, setExpanded] = useState<string[]>(["brand", "spec"]);
  const scopeIds = catQ ? [catQ] : groupQ ? (groups as any)[groupQ] ?? [] : null;
  const base = useMemo(() => dataProvider.getAllProducts().filter((p) => (!scopeIds || scopeIds.includes(p.category)) && (!q || `${p.name} ${p.brand} ${p.model}`.toLowerCase().includes(q))), [catQ, groupQ, q]); // eslint-disable-line
  const maxAvailablePrice = Math.max(1, ...base.map(finalPrice));
  const priceLimit = maxPrice ?? maxAvailablePrice;
  const priceFloor = Math.min(minPrice, priceLimit);
  const allBrands = Array.from(new Set(base.map((p) => p.brand))).sort();
  const facetMap = new Map<string, Set<string>>();
  base.forEach((p) => p.specs.forEach((sp) => { if (!facetMap.has(sp.label)) facetMap.set(sp.label, new Set()); facetMap.get(sp.label)!.add(sp.value); }));
  const facets = Array.from(facetMap.entries()).filter(([, values]) => values.size > 1).slice(0, 8).map(([label, values]) => ({ label, options: Array.from(values).sort() }));
    let list = base.filter((p) => (!brands.length || brands.includes(p.brand)) && finalPrice(p) >= priceFloor && finalPrice(p) <= priceLimit && (!onlyStock || p.availability !== "out-of-stock") && (!onlyDiscount || !!p.discountPercent) && specFilters.every(f => p.specs.some(sp => `${sp.label}: ${sp.value}` === f)));
  list = [...list].sort((a,b) => sort === "popular" ? Number(b.tags.includes("bestseller"))-Number(a.tags.includes("bestseller")) : sort === "cheap" ? finalPrice(a)-finalPrice(b) : sort === "expensive" ? finalPrice(b)-finalPrice(a) : sort === "discount" ? (b.discountPercent??0)-(a.discountPercent??0) : sort === "newest" ? Number(b.tags.includes("new"))-Number(a.tags.includes("new")) : 0);
  const cat = catQ ? dataProvider.getCategory(catQ) : undefined;
  const title = q ? `نتایج جستجو برای «${query.get("q")}»` : cat?.title ?? (groupQ === "systems" ? "سیستم‌های آماده" : groupQ === "components" ? "قطعات کامپیوتر" : groupQ === "accessories" ? "لوازم جانبی" : groupQ === "monitors" ? "مانیتورها" : "فروشگاه محصولات PC FASTER");
  const activeCount = brands.length + Number(onlyStock) + Number(onlyDiscount) + specFilters.length + Number(priceFloor > 0 || priceLimit < maxAvailablePrice);
  const reset = () => { setBrands([]); setOnlyStock(false); setOnlyDiscount(false); setSpecFilters([]); setMinPrice(0); setMaxPrice(null); setSort("default"); setFilterSearch(""); };
  const toggleSection = (id: string) => setExpanded(v => v.includes(id) ? v.filter(x => x !== id) : [...v, id]);
  const Section = ({ id, title: label, children }: { id: string; title: string; children: ReactNode }) => <section className="border-b border-[#ececf0] py-4"><button onClick={() => toggleSection(id)} className="flex w-full items-center justify-between text-right text-[13px] font-extrabold"><span>{label}</span><ChevronDown size={16} className={cn("transition", expanded.includes(id) && "rotate-180")}/></button>{expanded.includes(id) && <div className="mt-3">{children}</div>}</section>;
  const Filters = <div className="text-sm">
    <Section id="category" title="دسته‌بندی کالا"><ul className="max-h-52 space-y-2 overflow-auto">{cats.filter(c => !groupQ || (groups as any)[groupQ]?.includes(c.id)).map(c => <li key={c.id}><Link to={`/category/${c.slug}`} className={cn("block text-xs text-[#555] transition hover:text-[#d9364b]", catQ === c.id && "font-black text-[#d9364b]")}>{c.title}</Link></li>)}</ul></Section>
    {allBrands.length > 0 && <Section id="brand" title="برند"><div className="relative mb-3"><Search size={15} className="absolute right-3 top-3 text-[#92929b]"/><input value={filterSearch} onChange={e=>setFilterSearch(e.target.value)} placeholder="جستجو برند ..." className="h-11 w-full rounded-xl border border-[#dedee4] bg-white pr-9 pl-9 text-xs text-black outline-none transition focus:border-[#2877d5] focus:ring-2 focus:ring-[#2877d5]/10"/>{filterSearch&&<button aria-label="پاک کردن جستجو" onClick={()=>setFilterSearch("")} className="absolute left-3 top-3 text-[#777]"><X size={15}/></button>}</div><div className="max-h-56 space-y-0 overflow-auto pr-1">{allBrands.filter(b=>b.toLowerCase().includes(filterSearch.toLowerCase())).map(b => <label key={b} className="brand-filter-row flex min-h-11 cursor-pointer items-center justify-between gap-3 border-b border-[#f0f0f2] px-2 text-xs transition hover:bg-[#f8faff]"><span className="flex items-center gap-3"><input type="checkbox" className="pcf-check" checked={brands.includes(b)} onChange={() => setBrands(x => x.includes(b) ? x.filter(y=>y!==b) : [...x,b])}/><b className="text-[13px] font-extrabold text-black">{brandLabel(b)}</b></span><span dir="ltr" className="text-[11px] text-[#777]">{b}</span></label>)}</div></Section>}
    {facets.map(f => <Section key={f.label} id={`facet-${f.label}`} title={f.label}><div className="max-h-44 space-y-2 overflow-auto">{f.options.map(value=>{const key=`${f.label}: ${value}`; return <label key={key} className="flex cursor-pointer items-start gap-2 text-[11px]"><input type="checkbox" className="pcf-check mt-0.5" checked={specFilters.includes(key)} onChange={()=>setSpecFilters(x=>x.includes(key)?x.filter(v=>v!==key):[...x,key])}/><span>{value}</span></label>})}</div></Section>)}
    <Section id="price" title="محدوده قیمت"><PriceRangeFilter min={priceFloor} max={priceLimit} ceiling={maxAvailablePrice} onMinChange={setMinPrice} onMaxChange={setMaxPrice}/></Section>
    <Section id="availability" title="وضعیت و تخفیف"><div className="space-y-3"><label className="flex cursor-pointer items-center justify-between gap-3 text-xs"><span>فقط کالاهای موجود</span><input type="checkbox" className="pcf-check" checked={onlyStock} onChange={e=>setOnlyStock(e.target.checked)}/></label><label className="flex cursor-pointer items-center justify-between gap-3 text-xs"><span>فقط کالاهای تخفیف‌دار</span><input type="checkbox" className="pcf-check" checked={onlyDiscount} onChange={e=>setOnlyDiscount(e.target.checked)}/></label></div></Section>
  </div>;

  return <div className="catalog-page commerce-light-page min-h-screen bg-paper text-ink" dir="rtl">
    <div className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-center text-xs leading-6 text-amber-900">کاتالوگ فعلی نمونه آزمایشی است؛ API عمومی محصولات، قیمت و موجودی در بک‌اند موجود نیست و اطلاعات برای خرید واقعی تأیید نشده‌اند.</div>
    <div className="border-b border-[#e8e8ec] bg-white"><Container className="py-3"><nav className="flex flex-wrap items-center gap-1.5 text-[10px] text-[#888]" aria-label="مسیر صفحه"><Link to="/" className="hover:text-[#d9364b]">خانه</Link><ChevronLeft size={12}/><Link to="/products" className="hover:text-[#d9364b]">فروشگاه</Link>{cat && <><ChevronLeft size={12}/><span className="font-bold text-[#444]">{cat.title}</span></>}</nav></Container></div>
    <Container className="py-5 md:py-7">
      <header className="mb-5 border-b border-[#e7e7eb] pb-5"><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="mb-1 text-[11px] font-bold text-[#ef4056]">PC FASTER / فروشگاه</p><h1 className="text-xl font-black text-[#252431] md:text-2xl">{title}</h1><p className="mt-2 text-xs text-[#777]">{faNum(list.length)} کالا برای انتخاب شما</p></div><button onClick={()=>setFiltersOpen(true)} className="flex h-10 items-center gap-2 rounded-lg border border-[#e3e3e8] bg-white px-3 text-xs font-bold lg:hidden"><SlidersHorizontal size={15}/> فیلترها {activeCount>0 && <span className="rounded-full bg-[#ef4056] px-1.5 text-white">{faNum(activeCount)}</span>}</button></div></header>
      <div className="grid items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="sticky top-4 hidden max-h-[calc(100vh-2rem)] overflow-y-auto rounded-xl border border-[#e5e5e9] bg-white px-4 lg:block"><div className="flex items-center justify-between border-b border-[#ececf0] py-4"><div className="flex items-center gap-2 text-sm font-black"><SlidersHorizontal size={16}/> فیلترها</div><button onClick={reset} className="text-[11px] font-bold text-[#ef4056]">حذف همه</button></div>{Filters}</aside>
        <main className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e5e5e9] bg-white px-3 py-3"><div className="flex flex-wrap items-center gap-2 text-[11px] text-[#777]"><ArrowUpDown size={15}/><b className="text-[#333]">مرتب‌سازی:</b>{sorts.map(s=><button key={s.id} onClick={()=>setSort(s.id)} className={cn("rounded-lg px-2.5 py-1.5 transition",sort===s.id?"bg-[#fff0f1] font-extrabold text-[#d9364b]":"hover:bg-[#f5f5f7] hover:text-[#333]")}>{s.label}</button>)}</div><span className="text-[10px] text-[#888]">{faNum(list.length)} از {faNum(base.length)} کالا</span></div>
          {activeCount>0 && <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px]"><span className="font-bold text-[#666]">فیلترهای فعال:</span>{brands.map(b=><button key={b} onClick={()=>setBrands(x=>x.filter(v=>v!==b))} className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[#555] ring-1 ring-[#e5e5e9]">{b}<X size={11}/></button>)}{specFilters.map(f=><button key={f} onClick={()=>setSpecFilters(x=>x.filter(v=>v!==f))} className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[#555] ring-1 ring-[#e5e5e9]">{f}<X size={11}/></button>)}{onlyStock&&<button onClick={()=>setOnlyStock(false)} className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#e5e5e9]">فقط موجود <X size={11}/></button>}{onlyDiscount&&<button onClick={()=>setOnlyDiscount(false)} className="rounded-full bg-white px-2.5 py-1 ring-1 ring-[#e5e5e9]">تخفیف‌دار <X size={11}/></button>}<button onClick={reset} className="flex items-center gap-1 font-bold text-[#ef4056]"><RotateCcw size={11}/> پاک‌کردن همه</button></div>}
          {list.length ? <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4">{list.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="rounded-xl border border-[#eee] bg-white py-20 text-center"><PackageCheck className="mx-auto mb-3 text-[#aaa]" size={32}/><p className="font-bold">محصولی با این فیلترها پیدا نشد.</p><p className="mt-2 text-xs text-[#888]">فیلترها را کمی محدودتر کنید یا همه را پاک کنید.</p><button onClick={reset} className="mt-4 rounded-lg bg-[#ef4056] px-4 py-2 text-xs font-bold text-white">حذف فیلترها</button></div>}
        </main>
      </div>
    </Container>
    {filtersOpen && <div className="fixed inset-0 z-[80] lg:hidden"><button aria-label="بستن فیلترها" className="absolute inset-0 bg-black/50" onClick={()=>setFiltersOpen(false)}/><div className="absolute inset-y-0 right-0 w-[88%] max-w-sm overflow-y-auto bg-white p-5"><div className="mb-2 flex items-center justify-between"><h2 className="text-lg font-black">فیلترها</h2><div className="flex items-center gap-3"><button onClick={reset} className="text-xs font-bold text-[#ef4056]">حذف همه</button><button onClick={()=>setFiltersOpen(false)} aria-label="بستن"><X/></button></div></div>{Filters}<button onClick={()=>setFiltersOpen(false)} className="mt-6 w-full rounded-lg bg-[#ef4056] py-3 text-sm font-bold text-white">نمایش {faNum(list.length)} کالا</button></div></div>}
  </div>;
}
