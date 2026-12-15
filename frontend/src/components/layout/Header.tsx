import { useEffect, useRef, useState } from "react";
import { Search, User, Heart, GitCompareArrows, ShoppingCart, Menu, Phone, ChevronDown, X, MapPin, Bell, Cpu, Monitor, HardDrive, CircuitBoard, Headphones, Zap, Package, LogOut, Plus, Check, Truck } from "lucide-react";
import { dataProvider } from "@/data";
import type { NavItem } from "@/data/types";
import { Link } from "@/lib/router";
import { useStore } from "@/lib/store";
import { Img, Container } from "@/components/ui/primitives";
import { faNum, finalPrice } from "@/lib/format";
import { cn } from "@/utils/cn";
import { useAuth } from "@/lib/auth";

const settings = dataProvider.getSiteSettings();

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" aria-label={settings.name} className={cn("block shrink-0", className)}>
      <Img src={settings.logo} alt={settings.name} className="h-10 w-auto object-contain md:h-11" eager />
    </Link>
  );
}

function Badge({ n }: { n: number }) {
  if (!n) return null;
  return <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full grad-accent px-1 text-[10px] font-bold text-white">{faNum(n)}</span>;
}

function SearchBox({ onDone, className }: { onDone?: () => void; className?: string }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const results = dataProvider.searchProducts(q, 6);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h);
  }, []);
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (q.trim()) { window.location.hash = `/shop?q=${encodeURIComponent(q.trim())}`; setOpen(false); onDone?.(); } };
  return (
    <div ref={ref} className={cn("relative", className)}>
      <form onSubmit={submit} className="flex h-12 items-center overflow-hidden rounded-xl border border-white/10 bg-[#302b39] transition focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
        <input
          value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)}
          placeholder="جستجوی کارت گرافیک، سیستم گیمینگ، مانیتور..." aria-label="جستجو"
          className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm text-text outline-none placeholder:text-muted"
        />
        <button aria-label="جستجو" className="flex h-full w-12 items-center justify-center bg-accent text-white transition hover:bg-accent2"><Search size={18} /></button>
      </form>
      {open && q.trim() && (
        <div className="pop absolute inset-x-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-xl border border-line bg-surface shadow-2xl">
          {results.length === 0 ? <p className="p-4 text-sm text-muted">محصولی پیدا نشد.</p> : results.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} onClick={() => { setOpen(false); onDone?.(); }} className="flex items-center gap-3 border-b border-line/60 p-2.5 last:border-0 hover:bg-bg2">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg"><Img src={p.image} /></div>
              <div className="min-w-0 flex-1"><p className="truncate text-[13px] font-bold">{p.name}</p><p className="text-xs text-muted">{p.brand}</p></div>
              <span className="shrink-0 text-xs font-bold text-highlight">{faNum(finalPrice(p))}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MegaPanel({ item, close }: { item: NavItem; close: () => void }) {
  return (
    <div className="pop absolute inset-x-0 top-full z-40 border-y border-line bg-bg2 shadow-[0_30px_60px_-20px_rgba(0,0,0,.7)]">
      <Container className="grid grid-cols-12 gap-8 py-7">
        <div className={cn("grid gap-6", item.promo ? "col-span-9" : "col-span-12", `grid-cols-${Math.min(item.columns?.length ?? 3, 4)}`)} style={{ gridTemplateColumns: `repeat(${Math.min(item.columns?.length ?? 3, 4)}, minmax(0,1fr))` }}>
          {item.columns?.map((c) => (
            <div key={c.title}>
              <Link to={c.href ?? "#"} onClick={close} className="mb-3 block border-b border-line pb-2 text-sm font-extrabold text-highlight hover:text-white">{c.title}</Link>
              <ul className="space-y-1.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.href} onClick={close} className="flex items-center gap-2 text-[13px] text-text/85 transition hover:translate-x-[-3px] hover:text-accent2">
                      {l.label}{l.badge && <span className="rounded-md grad-accent px-1.5 text-[10px] font-bold text-white">{l.badge}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {item.promo && (
          <Link to={item.promo.href} onClick={close} className="group relative col-span-3 block aspect-[4/3] overflow-hidden rounded-2xl">
            <Img src={item.promo.image} className="transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4"><p className="text-xs text-highlight">{item.promo.subtitle}</p><p className="font-extrabold">{item.promo.title}</p></div>
          </Link>
        )}
      </Container>
    </div>
  );
}

function MobileMenu({ items, close, loggedIn }: { items: NavItem[]; close: () => void; loggedIn?: boolean }) {
  const [openId, setOpenId] = useState<string | null>("systems");
  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <div className="absolute inset-0 bg-black/60" onClick={close} />
      <aside className="slide-in-r absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-bg2 shadow-2xl">
        <div className="flex items-center justify-between border-b border-line p-4"><Logo /><button aria-label="بستن" onClick={close}><X /></button></div>
        <nav className="flex-1 overflow-y-auto p-2">
          {items.map((it) => {
            const subs = it.columns ? it.columns.flatMap((c) => c.links) : it.children ?? [];
            const open = openId === it.id;
            return (
              <div key={it.id} className="border-b border-line/60">
                <div className="flex items-center">
                  <Link to={it.href} onClick={close} className="flex-1 px-3 py-3.5 font-bold">{it.label}</Link>
                  {subs.length > 0 && <button aria-label="زیرمنو" onClick={() => setOpenId(open ? null : it.id)} className="p-3 text-muted"><ChevronDown size={18} className={cn("transition", open && "rotate-180")} /></button>}
                </div>
                {open && subs.length > 0 && (
                  <ul className="mb-2 mr-3 space-y-0.5 border-r border-line pr-3">
                    {subs.map((l) => <li key={l.label}><Link to={l.href} onClick={close} className="block py-2 text-sm text-muted hover:text-white">{l.label}</Link></li>)}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
        <div className="flex gap-3 border-t border-line px-4 py-3 text-sm font-bold">
          <Link to={loggedIn?"/account":"/login"} onClick={close} className="flex-1 rounded-lg bg-surface p-3 text-center">{loggedIn?"حساب کاربری":"ورود / ثبت‌نام"}</Link>
          <Link to="/wishlist" onClick={close} className="flex-1 rounded-lg bg-surface p-3 text-center">علاقه‌مندی‌ها</Link>
        </div>
        <div className="space-y-1 border-t border-line p-4 text-sm text-muted">
          <p className="flex items-center gap-2"><Phone size={14} /> {settings.contact.phones[0]}</p>
          <p className="flex items-center gap-2"><MapPin size={14} /> {settings.contact.hours}</p>
        </div>
      </aside>
    </div>
  );
}

const navIcons:Record<string,any>={components:CircuitBoard,systems:Cpu,monitors:Monitor,accessories:HardDrive,deals:Zap,service:Headphones};
function NoticeMenu(){
 const {notices,markNoticeRead,markAllRead}=useAuth(); const [open,setOpen]=useState(false); const unread=notices.filter(n=>n.unread).length;
 return <div className="relative"><button aria-label="اعلان‌ها" onClick={()=>setOpen(v=>!v)} className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#302b39] text-white hover:border-accent"><Bell size={19}/><Badge n={unread}/></button>{open&&<div className="pop absolute left-0 top-[calc(100%+12px)] z-[80] w-[min(360px,90vw)] overflow-hidden rounded-2xl border border-line bg-surface text-text shadow-2xl"><div className="flex items-center justify-between border-b border-line p-4"><div><b>اعلان‌های شما</b><p className="mt-1 text-xs text-muted">{unread?`${faNum(unread)} اعلان خوانده‌نشده`:'همه اعلان‌ها خوانده شده‌اند'}</p></div><button onClick={markAllRead} className="text-xs font-bold text-accent2">خواندن همه</button></div><div className="max-h-80 overflow-auto">{notices.map(n=><button key={n.id} onClick={()=>markNoticeRead(n.id)} className="flex w-full gap-3 border-b border-line/70 p-4 text-right hover:bg-bg2"><span className={cn('mt-1 h-2.5 w-2.5 shrink-0 rounded-full',n.unread?'bg-accent':'bg-transparent')}/><span className="min-w-0 flex-1"><b className="block text-sm">{n.title}</b><span className="mt-1 block text-xs leading-6 text-muted">{n.body}</span><span className="mt-2 block text-[10px] text-muted">{n.date}</span></span></button>)}</div></div>}</div>
}
function AccountMenu(){
 const {user,addresses,setDefaultAddress,logout}=useAuth(); const [open,setOpen]=useState(false); const current=addresses.find(a=>a.isDefault)||addresses[0];
 if(!user)return <Link to="/login" className="flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-[#302b39] px-4 text-sm font-bold text-white transition hover:border-accent"><User size={18}/>ورود / ثبت‌نام</Link>;
 return <div className="relative"><button onClick={()=>setOpen(v=>!v)} className="flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-[#302b39] px-3 text-sm font-bold text-white hover:border-accent"><User size={17}/><span className="flex flex-col items-start leading-tight"><b>پنل کاربری</b><small className="max-w-24 truncate text-[10px] font-medium text-white/60">{user.name.split(' ')[0]}</small></span><ChevronDown size={14}/></button>{open&&<div className="pop absolute left-0 top-[calc(100%+12px)] z-[80] w-72 overflow-hidden rounded-2xl border border-line bg-surface text-text shadow-2xl"><div className="border-b border-line p-4"><b>{user.name}</b><p className="mt-1 text-xs text-muted" dir="ltr">{user.email}</p><Link to="/account" onClick={()=>setOpen(false)} className="mt-3 inline-flex text-xs font-bold text-accent2">پنل کاربری و سفارش‌ها ←</Link></div><div className="p-3"><div className="mb-2 flex items-center justify-between"><span className="text-xs font-bold text-muted">ارسال به</span><Link to="/account?tab=addresses" onClick={()=>setOpen(false)} className="text-xs font-bold text-accent2">مدیریت آدرس‌ها</Link></div>{current?<div className="space-y-2">{addresses.map(a=><button key={a.id} onClick={()=>setDefaultAddress(a.id)} className="flex w-full items-start gap-2 rounded-xl bg-bg2 p-3 text-right hover:bg-bg"><MapPin size={16} className="mt-1 shrink-0 text-accent2"/><span className="min-w-0 flex-1"><b className="block text-sm">{a.title} · {a.city}، {a.province}</b><span className="mt-1 block truncate text-xs text-muted">{a.detail}</span></span>{a.isDefault&&<Check size={15} className="text-good"/>}</button>)}</div>:<p className="text-xs text-muted">هنوز آدرسی ثبت نشده است.</p>}<Link to="/account?tab=addresses" onClick={()=>setOpen(false)} className="mt-2 flex items-center gap-2 rounded-xl border border-dashed border-line p-3 text-xs font-bold text-accent2"><Plus size={15}/>ثبت آدرس جدید</Link></div><button onClick={()=>{logout();setOpen(false);}} className="flex w-full items-center gap-2 border-t border-line p-4 text-sm text-rose-500"><LogOut size={16}/>خروج از حساب</button></div>}</div>
}
function PromoBanner(){
  // Content and visibility are stored as site settings so the future admin panel can edit or hide this banner.
  const banner = settings.promoBanner;
  if (banner?.enabled === false) return null;
  if (!banner) return null;
  return <div className="border-b border-white/10 bg-[#15121c]"><div className="relative overflow-hidden bg-gradient-to-l from-[#2a173b] via-[#211d2d] to-[#162d36]">
    {banner.image && <img src={banner.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />}
    <div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(circle at 20% 50%,#ef4056 0,transparent 28%),radial-gradient(circle at 80% 50%,#12b8a6 0,transparent 30%)'}}/>
    <Container className="relative flex min-h-[54px] items-center justify-between gap-3 py-2"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-highlight"><Zap size={19}/></span><div><p className="text-sm font-black text-white">{banner.title}</p><p className="text-[11px] text-white/65">{banner.description}</p></div></div>{banner.href && banner.actionLabel && <Link to={banner.href} className="shrink-0 rounded-lg bg-accent px-4 py-2 text-xs font-black text-white">{banner.actionLabel}</Link>}</Container>
  </div></div>;
}

export function Header() {
  const nav = dataProvider.getNavigation();
  const { cartCount, wishlist, compare, setPanel } = useStore();
  const { user } = useAuth();
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const leaveTimer = useRef<number>(0);
  const enter = (id: string) => { window.clearTimeout(leaveTimer.current); setOpenId(id); };
  const leave = () => { leaveTimer.current = window.setTimeout(() => setOpenId(null), 120); };
  const active = nav.find((n) => n.id === openId);

  const action = "relative flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-bg2 text-text transition hover:border-accent hover:text-highlight";

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#211e29] text-white shadow-[0_12px_30px_-24px_rgba(0,0,0,.9)]">
      <PromoBanner/>
      {/* top bar */}
      <div className="hidden border-b border-white/[0.07] bg-[#1a1721] text-xs text-white/55 lg:block">
        <Container className="flex h-8 items-center justify-between">
          {settings.announcement?.trim() && <p className="truncate"><span className="ml-2 rounded-md grad-accent px-2 py-0.5 text-[10px] font-bold text-white">اطلاعیه</span>{settings.announcement}</p>}<div className="flex items-center gap-1 text-white/70"><Truck size={13}/>{user?<Link to="/account?tab=addresses" className="hover:text-white">مدیریت نشانی ارسال</Link>:<span>ارسال تخصصی قطعات کامپیوتر</span>}</div>
          <div className="flex items-center gap-5"><span className="flex items-center gap-1.5"><Phone size={13} />{settings.contact.phones[0]}</span><span>{settings.contact.hours}</span></div>
        </Container>
      </div>

      {/* desktop main bar */}
      <Container className="hidden h-[82px] items-center gap-7 lg:flex">
        <Logo />
        <SearchBox className="max-w-2xl flex-1" />
        <div className="mr-auto flex items-center gap-2">
          <AccountMenu/>
          {user&&<NoticeMenu/>}
          <Link aria-label="مقایسه" to="/compare" className={cn(action, "border-white/10 bg-[#302b39] text-white hover:border-accent")}><GitCompareArrows size={19} /><Badge n={compare.length} /></Link>
          <Link aria-label="علاقه‌مندی‌ها" to="/wishlist" className={cn(action, "border-white/10 bg-[#302b39] text-white hover:border-accent")}><Heart size={19} /><Badge n={wishlist.length} /></Link>
          <button aria-label="سبد خرید" onClick={() => setPanel("cart")} className={cn(action, "border-[#ef4056] bg-[#ef4056] text-white hover:border-[#d9364c] hover:bg-[#d9364c]")}><ShoppingCart size={19} /><Badge n={cartCount} /></button>
        </div>
      </Container>

      {/* desktop nav */}
      <nav className="relative hidden border-t border-white/[0.07] bg-[#292532] lg:block" onMouseLeave={leave}>
        <Container>
          <ul className="flex items-center gap-1 py-1">
            {nav.map((n) => {
              const has = !!(n.columns || n.children);
              return (
                <li key={n.id} className="relative" onMouseEnter={() => enter(n.id)}>
                  <Link to={n.href} onClick={() => setOpenId(null)} className={cn("flex h-12 items-center gap-1.5 rounded-lg px-4 text-[13px] font-bold transition", n.id === "components" ? "ml-2 border-l border-white/10 bg-white/[0.06] text-white hover:bg-white/[0.10]" : "text-white/75 hover:bg-white/[0.05] hover:text-white", openId === n.id ? "bg-white/[0.09] text-accent2" : "")}>
                    {(()=>{const Icon=navIcons[n.id]||Package;return <Icon size={16} className="text-highlight"/>})()}
                    {n.label}
                    {n.badge && <span className="rounded-md bg-surface px-1.5 text-[10px] text-highlight">{n.badge}</span>}
                    {has && <ChevronDown size={14} className={cn("transition", openId === n.id && "rotate-180")} />}
                  </Link>
                  {openId === n.id && <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-full grad-accent" />}
                  {openId === n.id && n.children && (
                    <ul className="pop absolute right-0 top-full z-40 min-w-[220px] overflow-hidden rounded-b-xl border border-line bg-bg2 py-2 shadow-2xl">
                      {n.children.map((c) => <li key={c.label}><Link to={c.href} onClick={() => setOpenId(null)} className="block px-4 py-2 text-[13px] hover:bg-surface hover:text-accent2">{c.label}</Link></li>)}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </Container>
        {active?.columns && <div onMouseEnter={() => enter(active.id)}><MegaPanel item={active} close={() => setOpenId(null)} /></div>}
      </nav>

      {/* mobile header */}
      <div className="lg:hidden">
        <div className="flex h-14 items-center justify-between gap-2 bg-[#211e29] px-3">
          <button aria-label="منو" onClick={() => setMobileMenu(true)} className="flex h-10 w-10 items-center justify-center rounded-lg bg-bg2"><Menu size={22} /></button>
          <Logo className="[&_img]:h-9" />
          <div className="flex items-center gap-1.5">
            <button aria-label="جستجو" onClick={() => setMobileSearch((s) => !s)} className="flex h-10 w-10 items-center justify-center rounded-lg bg-bg2">{mobileSearch ? <X size={20} /> : <Search size={20} />}</button>
            {user&&<NoticeMenu/>}
            {user?<Link aria-label="حساب کاربری" to="/account" className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-bg2 px-2.5 text-xs font-bold"><User size={17}/>پنل</Link>:null}
            <button aria-label="سبد خرید" onClick={() => setPanel("cart")} className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[#ef4056] bg-[#ef4056] text-white hover:bg-[#d9364c]"><ShoppingCart size={20} /><Badge n={cartCount} /></button>
          </div>
        </div>
        {mobileSearch && <div className="px-3 pb-3"><SearchBox onDone={() => setMobileSearch(false)} /></div>}
      </div>
      {mobileMenu && <MobileMenu items={nav} close={() => setMobileMenu(false)} loggedIn={!!user} />}
    </header>
  );
}
