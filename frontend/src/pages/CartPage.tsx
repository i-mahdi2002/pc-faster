import { useMemo, useState } from "react";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, ShieldCheck, Truck, Tag } from "lucide-react";
import { dataProvider } from "@/data";
import type { Product } from "@/data/types";
import { useStore } from "@/lib/store";
import { Link, useRoute } from "@/lib/router";
import { Container, Img } from "@/components/ui/primitives";
import { faNum } from "@/lib/format";

export function CartPage() {
  const { cart, setQty, removeFromCart } = useStore();
  const items = useMemo(() => Object.entries(cart).map(([lineId, qty]) => {
    const [id, variantId, warrantyId] = lineId.split("::");
    const product = dataProvider.getProduct(id);
    const variant = product?.variants?.find((v) => v.id === variantId);
    const warranty = product?.warranties?.find((w) => w.id === warrantyId);
    const unitPrice = product ? Math.round((product.price + (variant?.priceDelta ?? 0) + (warranty?.priceDelta ?? 0)) * (1 - (product.discountPercent ?? 0) / 100)) : 0;
    return { lineId, product, qty, variant, warranty, unitPrice };
  }).filter((x): x is {lineId:string;product:Product;qty:number;variant:NonNullable<Product["variants"]>[number]|undefined;warranty:NonNullable<Product["warranties"]>[number]|undefined;unitPrice:number} => !!x.product), [cart]);
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const subtotal = items.reduce((sum, x) => sum + x.unitPrice * x.qty, 0);
  const shipping = subtotal === 0 || subtotal >= 50000000 ? 0 : 350000;
  const total = Math.max(0, subtotal + shipping - discount);
  const applyCode = () => setDiscount(code.trim().toUpperCase() === "FASTER10" ? Math.round(subtotal * .1) : 0);
  return <div className="cart-page min-h-[65vh] bg-paper text-ink">
    <div className="border-b border-paperline bg-white"><Container className="py-7"><p className="text-xs text-ink2">خانه / سبد خرید</p><h1 className="mt-2 text-2xl font-black">سبد خرید شما</h1><p className="mt-1 text-sm text-ink2">{faNum(items.length)} محصول در سبد خرید</p></Container></div>
    <Container className="grid gap-6 py-7 lg:grid-cols-[1fr_360px]">
      {items.length === 0 ? <div className="col-span-full rounded-3xl border border-paperline bg-white px-5 py-16 text-center"><ShoppingBag className="mx-auto mb-4 text-accent" size={44}/><h2 className="text-xl font-black">سبد خرید شما خالی است</h2><p className="mt-2 text-sm text-ink2">برای شروع، محصولات موردنیازتان را از فروشگاه انتخاب کنید.</p><Link to="/products" className="mt-6 inline-flex items-center gap-2 rounded-xl commerce-cta px-6 py-3 font-bold text-white">مشاهده محصولات <ArrowLeft size={17}/></Link></div> : <>
        <section className="space-y-3">
          {items.map(({lineId,product:p,qty,variant,warranty,unitPrice}) => <article key={lineId} className="grid grid-cols-[84px_1fr] gap-3 rounded-2xl border border-paperline bg-white p-3 sm:grid-cols-[112px_1fr_auto] sm:items-center sm:p-4">
            <Link to={`/product/${p.slug}`} className="aspect-square overflow-hidden rounded-xl bg-paper"><Img src={p.image} alt={p.name}/></Link>
            <div className="min-w-0"><Link to={`/product/${p.slug}`} className="line-clamp-2 text-sm font-extrabold hover:text-accent">{p.name}</Link><p className="mt-1 text-xs text-ink2" dir="ltr">{p.brand} · {p.model}</p>{(variant || warranty) && <p className="mt-1 text-[11px] text-ink2">{variant?.label ?? "مدل پایه"}{warranty ? ` · ${warranty.label}` : ""}</p>}<p className="mt-2 text-sm font-black">{faNum(unitPrice)} تومان <span className="font-normal text-ink2">/ هر عدد</span></p><p className="mt-1 text-xs text-emerald-700">موجودی قابل سفارش</p>
              <div className="mt-3 flex items-center gap-3"><div className="flex items-center rounded-lg border border-paperline"><button aria-label="کاهش تعداد" onClick={()=>setQty(lineId,qty-1)} className="p-2"><Minus size={14}/></button><span className="min-w-8 text-center text-sm font-bold">{faNum(qty)}</span><button aria-label="افزایش تعداد" onClick={()=>setQty(lineId,qty+1)} className="p-2"><Plus size={14}/></button></div><button onClick={()=>removeFromCart(lineId)} className="flex items-center gap-1 text-xs text-rose-600"><Trash2 size={14}/> حذف</button></div>
            </div>
            <div className="col-span-2 text-left text-sm font-black sm:col-span-1 sm:min-w-28">{faNum(unitPrice*qty)} تومان</div>
          </article>)}
          <Link to="/products" className="inline-flex items-center gap-2 py-2 text-sm font-bold text-accent">← ادامه خرید</Link>
        </section>
        <aside className="h-fit rounded-2xl border border-paperline bg-white p-5 lg:sticky lg:top-28">
          <h2 className="text-lg font-black">خلاصه سفارش</h2>
          <div className="mt-4 space-y-3 text-sm"><div className="flex justify-between"><span className="text-ink2">جمع کالاها</span><b>{faNum(subtotal)} تومان</b></div><div className="flex justify-between"><span className="text-ink2">تخفیف</span><b className="text-emerald-700">− {faNum(discount)} تومان</b></div><div className="flex justify-between"><span className="text-ink2">هزینه ارسال</span><b>{shipping ? `${faNum(shipping)} تومان` : "رایگان"}</b></div></div>
          <div className="mt-4 flex gap-2"><input value={code} onChange={e=>setCode(e.target.value)} placeholder="کد تخفیف" className="min-w-0 flex-1 rounded-xl border border-paperline px-3 text-sm outline-none focus:border-accent"/><button onClick={applyCode} className="rounded-xl commerce-cta px-3 text-sm font-bold text-white"><Tag size={15}/></button></div>
          {code && discount===0 && <p className="mt-2 text-xs text-ink2">برای نمونه از کد FASTER10 استفاده کنید.</p>}
          <div className="my-4 border-t border-dashed border-paperline pt-4"><div className="flex items-center justify-between"><span className="font-bold">مبلغ قابل پرداخت</span><strong className="text-xl">{faNum(total)} <small className="text-xs">تومان</small></strong></div></div>
          <Link to={`/checkout${discount > 0 ? "?coupon=FASTER10" : ""}`} className="flex h-12 items-center justify-center rounded-xl commerce-cta font-extrabold text-white">ادامه و ثبت سفارش</Link>
          <div className="mt-4 space-y-2 text-xs text-ink2"><p className="flex items-center gap-2"><Truck size={15}/> ارسال هزینه‌دار برای سفارش‌های کمتر از ۵۰ میلیون</p><p className="flex items-center gap-2"><ShieldCheck size={15}/> پرداخت امن در نسخه نهایی فروشگاه</p></div>
        </aside>
      </>}
    </Container>
  </div>;
}

export function CheckoutPage() {
  const { cart } = useStore();
  const { query } = useRoute();
  const items = Object.entries(cart).map(([lineId,qty])=>{
    const [id,variantId,warrantyId]=lineId.split("::"); const p=dataProvider.getProduct(id);
    const variant=p?.variants?.find(v=>v.id===variantId); const warranty=p?.warranties?.find(w=>w.id===warrantyId);
    const unitPrice=p?Math.round((p.price+(variant?.priceDelta??0)+(warranty?.priceDelta??0))*(1-(p.discountPercent??0)/100)):0;
    return {lineId,p,qty,variant,warranty,unitPrice};
  }).filter((x):x is {lineId:string;p:Product;qty:number;variant:NonNullable<Product["variants"]>[number]|undefined;warranty:NonNullable<Product["warranties"]>[number]|undefined;unitPrice:number}=>!!x.p);
  const subtotal=items.reduce((s,x)=>s+x.unitPrice*x.qty,0);
  const discount = query.get("coupon") === "FASTER10" ? Math.round(subtotal * .1) : 0;
  const shipping = subtotal === 0 || subtotal >= 50000000 ? 0 : 350000;
  const total = Math.max(0, subtotal + shipping - discount);
  const [sent,setSent]=useState(false);
  if (!items.length) return <Container className="py-20 text-center"><h1 className="text-2xl font-black">سبد خرید خالی است</h1><Link to="/products" className="mt-4 inline-block text-accent">بازگشت به فروشگاه</Link></Container>;
  return <div className="cart-page checkout-page min-h-[65vh] bg-paper text-ink"><Container className="py-8"><p className="text-xs text-ink2">خانه / سبد خرید / تسویه حساب</p><h1 className="mt-2 text-2xl font-black">تکمیل اطلاعات سفارش</h1>
    {sent ? <div className="mt-8 rounded-3xl bg-white p-10 text-center"><ShieldCheck size={42} className="mx-auto text-emerald-600"/><h2 className="mt-3 text-xl font-black">اطلاعات سفارش ثبت آزمایشی شد</h2><p className="mt-2 text-sm text-ink2">این نسخه نمایشی به درگاه پرداخت یا سامانه سفارش متصل نیست.</p><Link to="/" className="mt-5 inline-block rounded-xl commerce-cta px-6 py-3 font-bold text-white">بازگشت به خانه</Link></div> :
    <form onSubmit={e=>{e.preventDefault();setSent(true)}} className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]"><section className="rounded-2xl bg-white p-5"><h2 className="font-black">اطلاعات تحویل گیرنده</h2><div className="mt-4 grid gap-4 sm:grid-cols-2">{[["نام و نام خانوادگی","name"],["شماره موبایل","tel"],["استان","province"],["شهر","city"]].map(([label,id])=><label key={id} className="text-sm font-bold">{label}<input name={id} type={id === "tel" ? "tel" : "text"} inputMode={id === "tel" ? "tel" : undefined} autoComplete={id === "name" ? "name" : id === "tel" ? "tel" : "address-level1"} pattern={id === "tel" ? "[0-9۰-۹٠-٩+\\- ]{10,15}" : undefined} required className="mt-2 h-11 w-full rounded-xl border border-paperline px-3 font-normal outline-none focus:border-accent" /></label>)}</div><label className="mt-4 block text-sm font-bold">آدرس کامل<input name="address" autoComplete="street-address" required className="mt-2 h-11 w-full rounded-xl border border-paperline px-3 font-normal outline-none focus:border-accent"/></label><label className="mt-4 block text-sm font-bold">توضیحات سفارش<textarea rows={3} className="mt-2 w-full rounded-xl border border-paperline p-3 font-normal"/></label></section>
      <aside className="h-fit rounded-2xl bg-white p-5"><h2 className="font-black">خلاصه پرداخت</h2>{items.map(x=><div key={x.lineId} className="mt-3 flex justify-between gap-3 text-xs"><span className="line-clamp-2">{x.p.name}{x.variant ? ` · ${x.variant.label}` : ""}{x.warranty ? ` · ${x.warranty.label}` : ""} × {faNum(x.qty)}</span><b>{faNum(x.unitPrice*x.qty)}</b></div>)}<div className="mt-4 space-y-2 border-t border-paperline pt-4 text-sm"><div className="flex justify-between"><span className="text-ink2">جمع کالاها</span><b>{faNum(subtotal)} تومان</b></div><div className="flex justify-between"><span className="text-ink2">تخفیف {discount ? "(FASTER10)" : ""}</span><b className="text-emerald-700">− {faNum(discount)} تومان</b></div><div className="flex justify-between"><span className="text-ink2">هزینه ارسال</span><b>{shipping ? `${faNum(shipping)} تومان` : "رایگان"}</b></div><div className="flex justify-between border-t border-paperline pt-3 text-base font-black"><span>مبلغ قابل پرداخت</span><span>{faNum(total)} تومان</span></div></div><button className="h-12 w-full rounded-xl commerce-cta font-extrabold text-white">ثبت آزمایشی سفارش</button><p className="mt-3 text-[11px] leading-5 text-ink2">پرداخت واقعی در این نمونه فعال نیست.</p></aside></form>}
  </Container></div>;
}
