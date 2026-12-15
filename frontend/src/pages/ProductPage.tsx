import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, Heart, GitCompareArrows, ShoppingCart, ShieldCheck, Truck, Headset, Minus, Plus, Share2, Store, BadgeCheck, CreditCard, PackageCheck, ChevronDown, Info, MessageCircle, ClipboardList, RotateCcw } from "lucide-react";
import { dataProvider } from "@/data";
import { Link, useRoute } from "@/lib/router";
import { useStore } from "@/lib/store";
import { Img, Container, Carousel, SectionHead } from "@/components/ui/primitives";
import { ProductCard } from "@/components/ui/ProductCard";
import { availabilityLabel, faNum } from "@/lib/format";
import { cn } from "@/utils/cn";

type ProductTab = "desc" | "specs" | "reviews" | "qa";
const tabs: { id: ProductTab; label: string; icon: typeof Info }[] = [
  { id: "desc", label: "معرفی محصول", icon: Info },
  { id: "specs", label: "مشخصات فنی", icon: ClipboardList },
  { id: "reviews", label: "دیدگاه کاربران", icon: MessageCircle },
  { id: "qa", label: "پرسش و پاسخ", icon: Headset },
];

export function ProductPage() {
  const { path } = useRoute();
  const id = decodeURIComponent(path.split("/")[2] ?? "");
  const p = dataProvider.getProduct(id);
  const { addToCart, toggleWishlist, toggleCompare, wishlist, compare } = useStore();
  const [qty, setQty] = useState(1);
  const [variantId, setVariantId] = useState("");
  const [warrantyId, setWarrantyId] = useState("");
  const [tab, setTab] = useState<ProductTab>("desc");
  const [zoom, setZoom] = useState(false);
  const [active, setActive] = useState(0);
  const [qaOpen, setQaOpen] = useState(false);
  const images = useMemo(() => p ? Array.from(new Set([p.image, ...(p.gallery ?? [])])).slice(0, 8) : [], [p]);
  const selectedVariant = p?.variants?.find((v) => v.id === variantId) ?? p?.variants?.[0];
  const selectedWarranty = p?.warranties?.find((w) => w.id === warrantyId) ?? p?.warranties?.find((w) => w.id === p?.defaultWarrantyId) ?? p?.warranties?.[0];
  useEffect(() => { setQty(1); setVariantId(""); setWarrantyId(""); setActive(0); }, [id]);

  if (!p) return <Container className="py-24 text-center"><p className="mb-4 text-lg">محصول پیدا نشد.</p><Link to="/shop" className="font-bold text-accent2">بازگشت به فروشگاه</Link></Container>;

  const cat = dataProvider.getCategory(p.category);
  const related = dataProvider.getRelated(p);
  const featured = dataProvider.getProducts({ tag: "featured", limit: 12 }).filter((item) => item.id !== p.id);
  const accessories = dataProvider.getProducts({ category: ["keyboard", "mouse", "headset", "mousepad", "streaming"], limit: 12 }).filter((item) => item.id !== p.id);
  const effectiveAvailability = selectedVariant?.availability ?? p.availability;
  const out = effectiveAvailability === "out-of-stock";
  const undiscounted = p.price + (selectedVariant?.priceDelta ?? 0) + (selectedWarranty?.priceDelta ?? 0);
  const price = Math.round(undiscounted * (1 - (p.discountPercent ?? 0) / 100));
  const currency = dataProvider.getSiteSettings().currency;
  const stockClass = effectiveAvailability === "in-stock" ? "text-emerald-500" : effectiveAvailability === "low-stock" ? "text-amber-500" : out ? "text-rose-500" : "text-violet-400";
  const money = (value: number) => `${faNum(value)} ${currency}`;
  const scrollToDetails = (next: ProductTab) => {
    setTab(next);
    document.getElementById("product-information")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const share = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: p.name, url: window.location.href }); } catch { /* User cancelled share. */ }
    } else {
      try { await navigator.clipboard?.writeText(window.location.href); } catch { /* Clipboard permission is optional. */ }
    }
  };

  return <main className="product-page commerce-light-page min-h-screen bg-paper text-ink" dir="rtl">
    <div className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-center text-xs leading-6 text-amber-900">اطلاعات این کالا از کاتالوگ نمونه فرانت‌اند است و قیمت، تنوع، گارانتی و موجودی آن به API واقعی فروشگاه متصل نیست.</div>
    <div className="product-crumb border-b border-paperline bg-paper2">
      <Container className="py-3.5">
        <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-1.5 text-[11px] text-ink2">
          <Link to="/" className="transition hover:text-accent2">خانه</Link><ChevronLeft size={12}/>
          <Link to="/shop" className="transition hover:text-accent2">فروشگاه</Link><ChevronLeft size={12}/>
          {cat && <><Link to={`/category/${cat.slug}`} className="transition hover:text-accent2">{cat.title}</Link><ChevronLeft size={12}/></>}
          <span className="max-w-[min(60vw,520px)] truncate font-semibold text-ink">{p.name}</span>
        </nav>
      </Container>
    </div>

    <Container className="py-5 md:py-7">
      <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="font-extrabold text-accent2" dir="ltr">{p.brand}</span><span className="text-ink2">/</span>
            <span className="text-ink2" dir="ltr">{p.model}</span>
            {p.edition && <span className="rounded-md bg-accent/10 px-2 py-0.5 font-bold text-accent2" dir="ltr">{p.edition}</span>}
          </div>
          <h1 className="text-lg font-black leading-8 md:text-2xl">{p.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-ink2">
            <span className={cn("font-bold", stockClass)}><span className="ml-1">●</span>{availabilityLabel[effectiveAvailability]}</span>
            {p.tags.includes("bestseller") && <span className="rounded-full bg-amber-500/10 px-2.5 py-1 font-bold text-amber-500">پرفروش</span>}
            {p.tags.includes("new") && <span className="rounded-full bg-accent/10 px-2.5 py-1 font-bold text-accent2">تازه‌رسیده</span>}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => toggleWishlist(p.id)} aria-label="افزودن به علاقه‌مندی" aria-pressed={wishlist.includes(p.id)} className={cn("product-icon-btn", wishlist.includes(p.id) && "is-active text-rose-500")}><Heart size={18} fill={wishlist.includes(p.id) ? "currentColor" : "none"}/></button>
          <button type="button" onClick={() => toggleCompare(p.id)} aria-label="افزودن به مقایسه" aria-pressed={compare.includes(p.id)} className={cn("product-icon-btn", compare.includes(p.id) && "is-active text-accent2")}><GitCompareArrows size={18}/></button>
          <button type="button" onClick={share} aria-label="اشتراک‌گذاری محصول" className="product-icon-btn"><Share2 size={18}/></button>
        </div>
      </header>

      {p.contentMode === "demo" && <div className="mb-4 rounded-xl border border-amber-500/25 bg-amber-500/5 px-4 py-3 text-[11px] leading-6 text-amber-700 dark:text-amber-300">این صفحه با داده‌های آزمایشی برای ارزیابی فروشگاه پر شده است. قیمت، موجودی، تنوع و گارانتی تا زمان اتصال به پنل مدیریت/انبار، پیشنهاد قطعی فروش نیستند.</div>}
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)_320px]">
        {/* Product gallery */}
        <section className="product-panel order-1 p-3 md:p-4" aria-label="گالری تصاویر محصول">
          <div className="flex gap-3">
            <div className="flex w-[54px] shrink-0 flex-col gap-2 md:w-[62px]">
              {images.map((image, index) => <button key={`${image}-${index}`} type="button" onClick={() => setActive(index)} aria-label={`نمایش تصویر ${index + 1}`} aria-pressed={active === index} className={cn("aspect-square overflow-hidden rounded-xl border-2 p-1 transition", active === index ? "border-accent bg-accent/10" : "product-thumbnail")}><Img src={image} alt={`${p.name} - تصویر ${index + 1}`} className="object-contain"/></button>)}
            </div>
            <div className="product-image-stage relative flex min-h-[300px] flex-1 items-center justify-center rounded-xl p-3 md:min-h-[440px]">
              <button type="button" onClick={() => setZoom(true)} aria-label="بزرگ‌نمایی تصویر محصول" className="flex h-full w-full cursor-zoom-in items-center justify-center">
                <Img src={images[active] ?? p.image} alt={p.name} eager className={cn("max-h-[430px] w-full object-contain", out && "opacity-55 grayscale")}/>
              </button>
              {!!p.discountPercent && <span className="absolute right-3 top-3 rounded-lg bg-rose-500 px-2.5 py-1 text-xs font-black text-white">{faNum(p.discountPercent)}٪ تخفیف</span>}
              {p.tags.includes("new") && <span className="absolute bottom-3 right-3 rounded-lg bg-accent/10 px-2.5 py-1 text-[10px] font-bold text-accent2">محصول جدید</span>}
            </div>
          </div>
          {p.contentMode === "demo" && <p className="mt-2 text-center text-[10px] leading-5 text-amber-600">برخی تصاویر تکمیلی از آرشیو تصویری همان گروه کالا برای آزمایش گالری استفاده شده‌اند و ممکن است تصویر دقیق همان SKU نباشند.</p>}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 border-t border-paperline pt-3 text-[11px] text-ink2">
            <span className="flex items-center gap-1"><Info size={13}/> گالری چندتصویری محصول</span>
            <button type="button" onClick={share} className="flex items-center gap-1 transition hover:text-accent2"><Share2 size={13}/> اشتراک‌گذاری</button>
          </div>
        </section>

        {/* Main product information */}
        <section className="product-panel order-2 p-4 md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paperline pb-3">
            <span className="rounded-lg bg-accent/10 px-3 py-1.5 text-xs font-extrabold text-accent2">{p.brand}</span>
            <span className={cn("text-xs font-bold", stockClass)}>● {availabilityLabel[effectiveAvailability]}</span>
          </div>
          <h2 className="mt-4 text-base font-black">نگاهی به ویژگی‌های محصول</h2>
          {p.summary && <p className="mt-2 text-xs leading-7 text-ink2">{p.summary}</p>}
          <div className="product-subpanel mt-4 rounded-xl p-3">
            <div className="mb-3 flex items-center justify-between"><b className="text-xs">ویژگی‌های برجسته</b><span className="text-[10px] text-ink2">خلاصه مشخصات</span></div>
            <div className="grid gap-2 sm:grid-cols-2">
              {p.specs.slice(0, 6).map((spec) => <div key={spec.label} className="product-spec-chip rounded-lg p-2.5"><span className="block text-[10px] text-ink2">{spec.label}</span><b className="mt-1 block text-xs leading-6">{spec.value}</b></div>)}
            </div>
          </div>
          <button type="button" onClick={() => scrollToDetails("specs")} className="product-outline-btn mt-4 flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-xs font-bold"><span>مشاهده همه ویژگی‌ها و مشخصات فنی</span><ChevronDown size={16}/></button>
          {p.variants?.length ? <div className="mt-5 border-t border-paperline pt-4"><div className="mb-3 flex items-center justify-between"><b className="text-xs">{p.variants[0].kind === "color" ? "انتخاب رنگ" : "انتخاب مدل"}</b><span className="text-[10px] text-ink2">{selectedVariant?.label}</span></div><div className="flex flex-wrap gap-2">{p.variants.map((v) => <button key={v.id} type="button" disabled={v.availability === "out-of-stock"} onClick={() => { setVariantId(v.id); setQty(1); }} aria-pressed={selectedVariant?.id === v.id} className={cn("rounded-xl border px-3 py-2 text-xs font-bold transition", selectedVariant?.id === v.id ? "border-accent bg-accent/10 text-accent2" : "product-outline-btn", v.availability === "out-of-stock" && "opacity-40 line-through")}>
            <span className="inline-flex items-center gap-2">{v.color && <i className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ backgroundColor: v.color }} />}{v.label}</span>{v.priceDelta !== 0 && <small className="mr-2 block pt-1 font-normal text-ink2">{v.priceDelta > 0 ? "+" : "−"}{faNum(Math.abs(v.priceDelta))} تومان</small>}
          </button>)}</div></div> : null}
          {p.warranties?.length ? <div className="mt-4 border-t border-paperline pt-4"><b className="mb-3 block text-xs">انتخاب گارانتی</b><div className="grid gap-2">{p.warranties.map((w) => <button key={w.id} type="button" onClick={() => setWarrantyId(w.id)} aria-pressed={selectedWarranty?.id === w.id} className={cn("flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-right text-xs", selectedWarranty?.id === w.id ? "border-accent bg-accent/10" : "product-outline-btn")}><span><b>{w.label}</b>{w.note && <small className="mt-1 block text-ink2">{w.note}</small>}</span><span className="shrink-0 font-bold">{w.priceDelta ? `+${faNum(w.priceDelta)} تومان` : "بدون هزینه اضافه"}</span></button>)}</div></div> : null}
          <div className="mt-5 space-y-3 border-t border-paperline pt-4 text-xs">
            <div className="flex items-center gap-2"><ShieldCheck size={17} className="shrink-0 text-emerald-500"/><span>ضمانت اصالت و سلامت فیزیکی کالا</span></div>
            <div className="flex items-center gap-2"><Truck size={17} className="shrink-0 text-emerald-500"/><span>ارسال ایمن و قابل پیگیری</span></div>
            <div className="flex items-center gap-2"><Headset size={17} className="shrink-0 text-emerald-500"/><span>مشاوره تخصصی پیش از خرید</span></div>
          </div>
        </section>

        {/* Seller and buy box */}
        <aside className="product-buybox order-3 h-fit p-4 md:p-5 xl:sticky xl:top-24">
          <div className="mb-4 flex items-center justify-between border-b border-paperline pb-3"><b className="text-sm">فروشنده</b><span className="text-[10px] text-ink2">فروشگاه تخصصی</span></div>
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent2"><Store size={21}/></div>
            <div className="min-w-0 flex-1"><b className="block text-xs">فروشگاه PC FASTER</b><p className="mt-1 text-[10px] text-ink2">فروشنده مستقیم</p></div>
            <BadgeCheck size={19} className="shrink-0 text-emerald-500"/>
          </div>
          <div className="mt-4 space-y-3 border-y border-paperline py-4 text-[11px]">
            <div className="flex items-center justify-between"><span className="text-ink2">وضعیت کالا</span><b className={stockClass}>{availabilityLabel[effectiveAvailability]}</b></div>
            <div className="flex items-center gap-2 text-ink2"><ShieldCheck size={15} className="text-emerald-500"/> ضمانت اصالت و سلامت کالا</div>
            <div className="flex items-center gap-2 text-ink2"><Truck size={15} className="text-emerald-500"/> ارسال ایمن و قابل پیگیری</div>
            <div className="flex items-center gap-2 text-ink2"><PackageCheck size={15} className="text-emerald-500"/> بسته‌بندی مناسب قطعات حساس</div>{selectedVariant?.sku && <div className="flex items-center justify-between text-ink2"><span>شناسه تنوع</span><b dir="ltr">{selectedVariant.sku}</b></div>}{selectedWarranty && <div className="flex items-center gap-2 text-ink2"><ShieldCheck size={15} className="text-accent2"/> {selectedWarranty.label}</div>}
          </div>
          <div className="mt-4">
            {!!p.discountPercent && <div className="mb-2 flex items-center justify-between text-[11px]"><span className="text-ink2 line-through">{money(undiscounted)}</span><span className="rounded-md bg-rose-500 px-2 py-1 font-bold text-white">{faNum(p.discountPercent)}٪ تخفیف</span></div>}
            <div className="flex items-end justify-between gap-2"><span className="text-xs text-ink2">قیمت واحد</span><div className="text-left"><b className="text-xl font-black tabular-nums">{out ? "ناموجود" : faNum(price)}</b>{!out && <span className="mr-1 text-[10px] text-ink2">{currency}</span>}</div></div>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl border border-paperline p-2.5">
            <span className="px-1 text-xs text-ink2">تعداد</span>
            <div className="flex items-center gap-1.5">
              <button type="button" aria-label="کاهش تعداد" disabled={qty <= 1} onClick={() => setQty((n) => Math.max(1, n - 1))} className="product-qty-btn"><Minus size={14}/></button>
              <output aria-live="polite" className="w-9 text-center text-sm font-black tabular-nums">{faNum(qty)}</output>
              <button type="button" aria-label="افزایش تعداد" disabled={qty >= 99} onClick={() => setQty((n) => Math.min(99, n + 1))} className="product-qty-btn"><Plus size={14}/></button>
            </div>
          </div>
          {!out && qty > 1 && <div className="mt-3 flex items-center justify-between text-xs"><span className="text-ink2">مجموع {faNum(qty)} عدد</span><b className="font-black text-accent2">{money(price * qty)}</b></div>}
          <button type="button" disabled={out} onClick={() => addToCart(p.id, qty, selectedVariant?.id, selectedWarranty?.id)} className="product-add-btn commerce-cta mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-black text-white transition disabled:cursor-not-allowed disabled:opacity-40"><ShoppingCart size={18}/>{out ? "در حال حاضر ناموجود" : "افزودن به سبد خرید"}</button>
          <div className="product-subpanel mt-4 rounded-xl p-3"><div className="mb-2 flex items-center gap-2 text-xs font-bold"><CreditCard size={16} className="text-accent2"/> روش پرداخت</div><p className="text-[10px] leading-6 text-ink2">پرداخت آنلاین در مرحله ثبت سفارش انجام می‌شود. مبلغ نهایی سفارش در سبد خرید و پیش از پرداخت قابل مشاهده است.</p></div>
          <p className="mt-3 text-center text-[10px] leading-5 text-ink2">هزینه و زمان ارسال پس از مشخص‌شدن نشانی و روش ارسال محاسبه می‌شود.</p>
        </aside>
      </div>

      {/* Service assurance strip */}
      <div className="product-assurance mt-5 grid gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-center gap-2.5 text-xs"><ShieldCheck className="text-accent2" size={19}/><span>تضمین اصالت کالا</span></div>
        <div className="flex items-center gap-2.5 text-xs"><Truck className="text-accent2" size={19}/><span>ارسال ایمن سفارش</span></div>
        <div className="flex items-center gap-2.5 text-xs"><Headset className="text-accent2" size={19}/><span>مشاوره تخصصی خرید</span></div>
        <div className="flex items-center gap-2.5 text-xs"><RotateCcw className="text-accent2" size={19}/><span>پیگیری وضعیت سفارش</span></div>
      </div>

      {/* Long-form product information */}
      <section id="product-information" className="product-panel mt-6 scroll-mt-28 overflow-hidden">
        <div className="flex flex-wrap gap-1 border-b border-paperline px-3 pt-2 md:px-5">
          {tabs.map(({ id: tabId, label, icon: Icon }) => <button key={tabId} type="button" onClick={() => setTab(tabId)} aria-pressed={tab === tabId} className={cn("product-tab flex items-center gap-2 border-b-2 px-3 py-4 text-xs font-bold transition md:px-5", tab === tabId && "is-active")}><Icon size={15}/>{label}</button>)}
        </div>
        <div className="min-h-[230px] p-4 md:p-7">
          {tab === "desc" && <div className="max-w-5xl"><h2 className="mb-4 text-base font-black">معرفی {p.name}</h2><p className="text-sm leading-9 text-ink2">{p.summary ?? `برای آشنایی با ${p.name}، مشخصات فنی و ویژگی‌های ثبت‌شده در جدول مشخصات را بررسی کنید. در صورت نیاز به راهنمایی برای انتخاب یا سازگاری قطعات، با کارشناسان PC FASTER تماس بگیرید.`}</p><button type="button" onClick={() => setTab("specs")} className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-accent2 hover:underline">رفتن به مشخصات فنی <ChevronLeft size={14}/></button></div>}
          {tab === "specs" && <div><h2 className="mb-4 text-base font-black">مشخصات فنی {p.name}</h2><div className="overflow-hidden rounded-xl border border-paperline"><table className="w-full border-collapse text-right text-xs"><tbody>{[...p.specs, { label: "برند", value: p.brand }, { label: "مدل", value: p.model }, { label: "دسته‌بندی", value: cat?.title ?? p.category }].map((spec, index) => <tr key={`${spec.label}-${index}`} className={index % 2 === 0 ? "product-table-row product-table-row-alt" : "product-table-row"}><th scope="row" className="w-[34%] border-l border-paperline p-3 font-medium text-ink2 md:w-1/3 md:p-4">{spec.label}</th><td className="p-3 font-bold md:p-4">{spec.value}</td></tr>)}</tbody></table></div>{p.sourceUrls?.length ? <div className="mt-4 rounded-xl border border-paperline p-4"><b className="text-xs">منابع مشخصات و اطلاعات</b><ul className="mt-2 space-y-2">{p.sourceUrls.map((url) => <li key={url}><a href={url} target="_blank" rel="noreferrer" className="break-all text-[11px] font-semibold text-accent2 hover:underline">مشاهده منبع سازنده / فروشگاه مرجع ↗</a></li>)}</ul><p className="mt-2 text-[10px] leading-5 text-ink2">ذکر منبع به معنی مجوز بازنشر تصاویر یا محتوای دارای حق نشر نیست. پیش از انتشار تجاری، مجوز رسانه و صحت داده‌های فروش باید بررسی شود.</p></div> : null}</div>}
          {tab === "reviews" && <div className="space-y-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-base font-black">دیدگاه کاربران</h2><p className="mt-1 text-xs text-ink2">{p.reviews?.length ? `${faNum(p.reviews.length)} دیدگاه نمونه برای بررسی ظاهر فروشگاه` : "هنوز دیدگاهی ثبت نشده است."}</p></div>{p.contentMode === "demo" && <span className="rounded-lg bg-amber-500/10 px-3 py-2 text-[10px] font-bold text-amber-600">محتوای آزمایشی — نظر واقعی مشتری نیست</span>}</div>{p.reviews?.length ? p.reviews.map((review) => <article key={review.id} className="product-subpanel rounded-xl p-4"><div className="flex flex-wrap items-center justify-between gap-2"><div><b className="text-xs">{review.author}</b><span className="mr-2 text-[10px] text-ink2">{review.date}</span></div><span className="text-xs font-bold text-amber-500">★ {faNum(review.rating)} از ۵</span></div><h3 className="mt-3 text-sm font-bold">{review.title}</h3><p className="mt-2 text-xs leading-7 text-ink2">{review.body}</p>{review.demo && <p className="mt-3 text-[10px] font-bold text-amber-600">نمونه آزمایشی رابط کاربری</p>}</article>) : <p className="text-xs text-ink2">برای این محصول هنوز دیدگاه تأییدشده‌ای ثبت نشده است.</p>}</div>}
          {tab === "qa" && <div className="space-y-4"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-base font-black">پرسش و پاسخ</h2><p className="mt-1 text-xs text-ink2">پرسش‌های متداول و راهنمای انتخاب</p></div><button type="button" onClick={() => setQaOpen((v) => !v)} className="product-outline-btn rounded-xl px-4 py-2.5 text-xs font-bold">{qaOpen ? "بستن راهنما" : "راهنمای پرسش از کارشناسان"}</button></div>{p.questions?.map((item) => <article key={item.id} className="product-subpanel rounded-xl p-4"><b className="text-xs">سؤال: {item.question}</b><p className="mt-2 text-xs leading-7 text-ink2">{item.answer}</p>{item.demo && <span className="mt-2 inline-block text-[10px] font-bold text-amber-600">پاسخ نمونه رابط کاربری</span>}</article>)}{qaOpen && <div className="product-subpanel rounded-xl p-4 text-xs leading-7 text-ink2">فرم ارسال پرسش پس از اتصال حساب کاربری و API فعال می‌شود. فعلاً این بخش برای بررسی نمایش پرسش‌های نمونه است.</div>}</div>}
        </div>
      </section>

      {related.length > 0 && <section className="mt-10"><SectionHead title="محصولات مشابه" subtitle="محصولات هم‌دسته با این کالا" tone="light"/><Carousel>{related.map((product) => <ProductCard key={product.id} product={product}/>)}</Carousel></section>}
      {accessories.length > 0 && <section className="mt-10"><SectionHead title="لوازم جانبی پیشنهادی" subtitle="تجهیزات مکمل برای تکمیل فضای کار و بازی" tone="light"/><Carousel>{accessories.map((product) => <ProductCard key={product.id} product={product}/>)}</Carousel></section>}
      {featured.length > 0 && <section className="mt-10"><SectionHead title="منتخب‌های PC FASTER" subtitle="محصولات منتخب از دسته‌بندی‌های مختلف فروشگاه" tone="light"/><Carousel>{featured.map((product) => <ProductCard key={product.id} product={product}/>)}</Carousel></section>}
    </Container>

    {zoom && <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label="نمایش تصویر محصول" onClick={() => setZoom(false)}><button type="button" aria-label="بستن تصویر" className="absolute left-5 top-5 rounded-full bg-white/10 px-4 py-2 text-white">بستن ✕</button><Img src={images[active] ?? p.image} alt={p.name} className="max-h-[90vh] max-w-[90vw] object-contain"/></div>}
  </main>;
}
