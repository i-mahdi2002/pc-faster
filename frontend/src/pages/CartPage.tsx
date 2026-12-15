import { useMemo } from "react";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, ShieldCheck } from "lucide-react";
import { dataProvider } from "@/data";
import type { Product } from "@/data/types";
import { useStore } from "@/lib/store";
import { Link } from "@/lib/router";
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
  const subtotal = items.reduce((sum, x) => sum + x.unitPrice * x.qty, 0);
  return <div className="cart-page min-h-[65vh] bg-paper text-ink">
    <div className="border-b border-paperline bg-white"><Container className="py-7"><p className="text-xs text-ink2">خانه / سبد خرید</p><h1 className="mt-2 text-2xl font-black">سبد خرید شما</h1><p className="mt-1 text-sm text-ink2">{faNum(items.length)} محصول در سبد خرید</p></Container></div>
    <Container className="grid gap-6 py-7 lg:grid-cols-[1fr_360px]"><div className="col-span-full rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-7 text-amber-900">این سبد فقط در همین مرورگر نگهداری می‌شود. کاتالوگ و قیمت‌ها داده نمونه‌اند و API عمومی محصولات، موجودی، تخفیف و ثبت سفارش در بک‌اند فعلی ارائه نشده است؛ بنابراین مبلغ‌ها پیش‌فاکتور معتبر نیستند.</div>
      {items.length === 0 ? <div className="col-span-full rounded-3xl border border-paperline bg-white px-5 py-16 text-center"><ShoppingBag className="mx-auto mb-4 text-accent" size={44}/><h2 className="text-xl font-black">سبد خرید شما خالی است</h2><p className="mt-2 text-sm text-ink2">برای شروع، محصولات موردنیازتان را از فروشگاه انتخاب کنید.</p><Link to="/products" className="mt-6 inline-flex items-center gap-2 rounded-xl commerce-cta px-6 py-3 font-bold text-white">مشاهده محصولات <ArrowLeft size={17}/></Link></div> : <>
        <section className="space-y-3">
          {items.map(({lineId,product:p,qty,variant,warranty,unitPrice}) => <article key={lineId} className="grid grid-cols-[84px_1fr] gap-3 rounded-2xl border border-paperline bg-white p-3 sm:grid-cols-[112px_1fr_auto] sm:items-center sm:p-4">
            <Link to={`/product/${p.slug}`} className="aspect-square overflow-hidden rounded-xl bg-paper"><Img src={p.image} alt={p.name}/></Link>
            <div className="min-w-0"><Link to={`/product/${p.slug}`} className="line-clamp-2 text-sm font-extrabold hover:text-accent">{p.name}</Link><p className="mt-1 text-xs text-ink2" dir="ltr">{p.brand} · {p.model}</p>{(variant || warranty) && <p className="mt-1 text-[11px] text-ink2">{variant?.label ?? "مدل پایه"}{warranty ? ` · ${warranty.label}` : ""}</p>}<p className="mt-2 text-sm font-black">{faNum(unitPrice)} تومان <span className="font-normal text-ink2">/ هر عدد</span></p><p className="mt-1 text-xs text-amber-700">موجودی نمونه؛ تأیید نشده</p>
              <div className="mt-3 flex items-center gap-3"><div className="flex items-center rounded-lg border border-paperline"><button aria-label="کاهش تعداد" onClick={()=>setQty(lineId,qty-1)} className="p-2"><Minus size={14}/></button><span className="min-w-8 text-center text-sm font-bold">{faNum(qty)}</span><button aria-label="افزایش تعداد" onClick={()=>setQty(lineId,qty+1)} className="p-2"><Plus size={14}/></button></div><button onClick={()=>removeFromCart(lineId)} className="flex items-center gap-1 text-xs text-rose-600"><Trash2 size={14}/> حذف</button></div>
            </div>
            <div className="col-span-2 text-left text-sm font-black sm:col-span-1 sm:min-w-28">{faNum(unitPrice*qty)} تومان</div>
          </article>)}
          <Link to="/products" className="inline-flex items-center gap-2 py-2 text-sm font-bold text-accent">← ادامه خرید</Link>
        </section>
        <aside className="h-fit rounded-2xl border border-paperline bg-white p-5 lg:sticky lg:top-28">
          <h2 className="text-lg font-black">خلاصه سفارش</h2>
          <div className="my-4 border-t border-dashed border-paperline pt-4"><div className="flex items-center justify-between"><span className="font-bold">جمع نمونه کالاها</span><strong className="text-xl">{faNum(subtotal)} <small className="text-xs">تومان</small></strong></div></div>
          <button type="button" disabled className="flex h-12 w-full cursor-not-allowed items-center justify-center rounded-xl bg-slate-300 font-extrabold text-slate-600">ثبت سفارش غیرفعال است</button>
          <p className="mt-3 text-xs leading-6 text-rose-700">API ثبت سفارش، محاسبه ارسال، کوپن و درگاه پرداخت در بک‌اند موجود نیست. برای جلوگیری از ثبت سفارش غیرواقعی، ادامه خرید غیرفعال شده است.</p>
        </aside>
      </>}
    </Container>
  </div>;
}

export function CheckoutPage() {
  const { cart } = useStore();
  const itemCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  return <div className="cart-page min-h-[65vh] bg-paper text-ink"><Container className="py-16"><div className="mx-auto max-w-2xl rounded-3xl border border-amber-300 bg-white p-8 text-center"><ShieldCheck size={42} className="mx-auto text-amber-600"/><h1 className="mt-4 text-2xl font-black">ثبت سفارش هنوز فعال نیست</h1><p className="mt-3 text-sm leading-8 text-ink2">در بک‌اند فعلی API عمومی ایجاد سفارش، محاسبه ارسال، پرداخت و پیگیری سفارش وجود ندارد. به همین دلیل فرم سفارش نمایشی حذف شده و هیچ اطلاعاتی به‌عنوان سفارش واقعی ثبت نمی‌شود.</p><p className="mt-3 text-xs text-ink2">تعداد اقلام موجود در سبد محلی: {faNum(itemCount)}</p><Link to="/cart" className="mt-6 inline-flex rounded-xl commerce-cta px-6 py-3 font-bold text-white">بازگشت به سبد خرید</Link></div></Container></div>;
}
