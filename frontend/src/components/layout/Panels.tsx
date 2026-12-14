import { X, Trash2, Minus, Plus, ShoppingCart, Heart, GitCompareArrows, User } from "lucide-react";
import { dataProvider } from "@/data";
import type { Product } from "@/data/types";
import { useStore } from "@/lib/store";
import { Link } from "@/lib/router";
import { Img, Button } from "@/components/ui/primitives";
import { faNum, finalPrice, availabilityLabel } from "@/lib/format";
import type { ReactNode } from "react";

const cur = dataProvider.getSiteSettings().currency;

function Drawer({ title, icon, children, footer }: { title: string; icon: ReactNode; children: ReactNode; footer?: ReactNode }) {
  const { setPanel } = useStore();
  return (
    <div className="fixed inset-0 z-[70]">
      <div className="absolute inset-0 bg-black/60" onClick={() => setPanel(null)} />
      <aside className="slide-in-r absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-bg2 shadow-2xl">
        <header className="flex items-center justify-between border-b border-line p-4">
          <h2 className="flex items-center gap-2 font-extrabold text-highlight">{icon}{title}</h2>
          <button aria-label="بستن" onClick={() => setPanel(null)} className="rounded-lg p-1.5 hover:bg-surface"><X size={20} /></button>
        </header>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
        {footer && <footer className="border-t border-line p-4">{footer}</footer>}
      </aside>
    </div>
  );
}
const Empty = ({ text }: { text: string }) => <p className="py-16 text-center text-sm text-muted">{text}</p>;

function Cart() {
  const { cart, setQty, removeFromCart, setPanel } = useStore();
  const lines = Object.entries(cart).map(([id, q]) => ({ p: dataProvider.getProduct(id)!, q })).filter((l) => l.p);
  const total = lines.reduce((a, l) => a + finalPrice(l.p) * l.q, 0);
  return (
    <Drawer title="سبد خرید" icon={<ShoppingCart size={18} />} footer={lines.length > 0 && (
      <div className="space-y-3">
        <div className="flex items-center justify-between"><span className="text-muted">جمع کل</span><b className="text-lg">{faNum(total)} <small className="text-xs font-normal text-muted">{cur}</small></b></div>
        <Link to="/cart" onClick={() => setPanel(null)} className="block w-full rounded-xl commerce-cta py-3 text-center text-sm font-extrabold text-white">مشاهده سبد خرید و ادامه سفارش</Link>
      </div>
    )}>
      {lines.length === 0 ? <Empty text="سبد خرید شما خالی است." /> : (
        <ul className="space-y-3">
          {lines.map(({ p, q }) => (
            <li key={p.id} className="flex gap-3 rounded-xl border border-line bg-surface/60 p-2.5">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg"><Img src={p.image} /></div>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link to={`/product/${p.id}`} onClick={() => setPanel(null)} className="line-clamp-2 text-[13px] font-bold">{p.name}</Link>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center gap-1 rounded-lg border border-line">
                    <button aria-label="افزایش" onClick={() => setQty(p.id, q + 1)} className="p-1.5"><Plus size={14} /></button>
                    <span className="w-6 text-center text-sm">{faNum(q)}</span>
                    <button aria-label="کاهش" onClick={() => setQty(p.id, q - 1)} className="p-1.5"><Minus size={14} /></button>
                  </div>
                  <b className="text-sm text-highlight">{faNum(finalPrice(p) * q)}</b>
                </div>
              </div>
              <button aria-label="حذف" onClick={() => removeFromCart(p.id)} className="self-start p-1 text-muted hover:text-rose-400"><Trash2 size={16} /></button>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}

function Wishlist() {
  const { wishlist, toggleWishlist, addToCart, setPanel } = useStore();
  const list = wishlist.map((id) => dataProvider.getProduct(id)!).filter(Boolean);
  return (
    <Drawer title="علاقه‌مندی‌ها" icon={<Heart size={18} />}>
      {list.length === 0 ? <Empty text="هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید." /> : (
        <ul className="space-y-3">
          {list.map((p) => (
            <li key={p.id} className="flex gap-3 rounded-xl border border-line bg-surface/60 p-2.5">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg"><Img src={p.image} /></div>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link to={`/product/${p.id}`} onClick={() => setPanel(null)} className="line-clamp-2 text-[13px] font-bold">{p.name}</Link>
                <div className="mt-auto flex items-center justify-between"><b className="text-sm text-highlight">{faNum(finalPrice(p))}</b>
                  <button onClick={() => addToCart(p.id)} className="rounded-lg commerce-cta px-3 py-1.5 text-xs font-bold text-white">افزودن به سبد</button></div>
              </div>
              <button aria-label="حذف" onClick={() => toggleWishlist(p.id)} className="self-start p-1 text-muted hover:text-rose-400"><X size={16} /></button>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
}

function Compare() {
  const { compare, toggleCompare, clearCompare, setPanel, addToCart } = useStore();
  const list = compare.map((id) => dataProvider.getProduct(id)!).filter(Boolean) as Product[];
  const labels = Array.from(new Set(list.flatMap((p) => p.specs.map((s) => s.label))));
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-black/70" onClick={() => setPanel(null)} />
      <div className="pop relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-line bg-bg2 shadow-2xl sm:rounded-3xl">
        <header className="flex items-center justify-between border-b border-line p-4">
          <h2 className="flex items-center gap-2 font-extrabold text-highlight"><GitCompareArrows size={18} />مقایسه محصولات</h2>
          <div className="flex items-center gap-3">{list.length > 0 && <button onClick={clearCompare} className="text-xs text-muted hover:text-white">پاک‌کردن همه</button>}<button aria-label="بستن" onClick={() => setPanel(null)}><X size={20} /></button></div>
        </header>
        <div className="overflow-auto p-4">
          {list.length < 1 ? <Empty text="با دکمه مقایسه روی کارت محصولات، تا ۴ محصول را کنار هم ببینید." /> : (
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead><tr><th className="w-28 p-2" />
                {list.map((p) => (
                  <th key={p.id} className="p-2 align-top">
                    <div className="relative mx-auto w-36 text-center">
                      <button aria-label="حذف" onClick={() => toggleCompare(p.id)} className="absolute -left-1 -top-1 z-10 rounded-full bg-bg p-1"><X size={14} /></button>
                      <div className="aspect-square overflow-hidden rounded-xl"><Img src={p.image} /></div>
                      <p className="mt-2 line-clamp-2 text-xs font-bold">{p.name}</p>
                    </div>
                  </th>))}
              </tr></thead>
              <tbody>
                <tr className="border-t border-line"><td className="p-2 text-muted">قیمت</td>{list.map((p) => <td key={p.id} className="p-2 text-center font-extrabold text-highlight">{faNum(finalPrice(p))} {cur}</td>)}</tr>
                <tr className="border-t border-line"><td className="p-2 text-muted">برند</td>{list.map((p) => <td key={p.id} className="p-2 text-center" dir="ltr">{p.brand}</td>)}</tr>
                <tr className="border-t border-line"><td className="p-2 text-muted">موجودی</td>{list.map((p) => <td key={p.id} className="p-2 text-center">{availabilityLabel[p.availability]}</td>)}</tr>
                {labels.map((l) => <tr key={l} className="border-t border-line"><td className="p-2 text-muted">{l}</td>{list.map((p) => <td key={p.id} className="p-2 text-center">{p.specs.find((s) => s.label === l)?.value ?? "—"}</td>)}</tr>)}
                <tr className="border-t border-line"><td />{list.map((p) => <td key={p.id} className="p-2 text-center"><button onClick={() => addToCart(p.id)} className="rounded-lg commerce-cta px-3 py-1.5 text-xs font-bold text-white">افزودن به سبد</button></td>)}</tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

function Account() {
  const { setPanel } = useStore();
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70" onClick={() => setPanel(null)} />
      <form onSubmit={(e) => { e.preventDefault(); setPanel(null); }} className="pop relative w-full max-w-sm space-y-4 rounded-3xl border border-line bg-bg2 p-6 shadow-2xl">
        <button type="button" aria-label="بستن" onClick={() => setPanel(null)} className="absolute left-4 top-4"><X size={20} /></button>
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl grad-accent"><User /></div>
        <h2 className="text-lg font-extrabold">ورود یا ثبت‌نام</h2>
        <p className="text-sm text-muted">شماره موبایل خود را وارد کنید (نمونه نمایشی — بدون بک‌اند).</p>
        <input dir="ltr" inputMode="tel" placeholder="09xxxxxxxxx" className="h-12 w-full rounded-xl border border-line bg-bg px-4 text-center outline-none focus:border-accent" />
        <Button type="submit" className="w-full">دریافت کد تایید</Button>
      </form>
    </div>
  );
}

export function Panels() {
  const { panel, toast } = useStore();
  return (
    <>
      {panel === "cart" && <Cart />}
      {panel === "wishlist" && <Wishlist />}
      {panel === "compare" && <Compare />}
      {panel === "account" && <Account />}
      {toast && <div role="status" className="pop fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 rounded-xl border border-accent/50 bg-surface px-5 py-3 text-sm font-bold shadow-2xl">{toast}</div>}
    </>
  );
}
