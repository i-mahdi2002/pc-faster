import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { dataProvider } from "@/data";
import { Link } from "@/lib/router";
import { Icon } from "@/lib/icons";
import { Container } from "@/components/ui/primitives";
import { Logo } from "./Header";

export function Footer() {
  const f = dataProvider.getFooter();
  const s = dataProvider.getSiteSettings();
  return (
    <footer id="footer" className="border-t border-line bg-bg text-text">
      <div className="border-b border-line bg-[linear-gradient(90deg,#2a1560,#5a24c8_55%,#8a35d6)]">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-center md:flex-row md:text-right">
          <div>
            <p className="text-lg font-extrabold">برای ساخت سیستم رویایی‌تان مشاوره بگیرید</p>
            <p className="text-sm text-white/75">کارشناسان PC FASTER در انتخاب قطعات کنار شما هستند.</p>
          </div>
          <a href={`tel:${s.contact.phones[0]}`} className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-extrabold text-ink"><Phone size={18} /> {s.contact.phones[0]}</a>
        </Container>
      </div>
      <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="md:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 text-sm leading-7 text-muted">{f.about}</p>
          <ul className="mt-5 space-y-2.5 text-sm text-text/85">
            <li className="flex gap-2"><MapPin size={16} className="mt-1 shrink-0 text-accent2" />{s.contact.address}</li>
            <li className="flex gap-2"><Phone size={16} className="mt-1 shrink-0 text-accent2" />{s.contact.phones.join(" — ")}</li>
            <li className="flex gap-2"><MessageCircle size={16} className="mt-1 shrink-0 text-accent2" />واتس‌اپ: {s.contact.whatsapp}</li>
            <li className="flex gap-2"><Mail size={16} className="mt-1 shrink-0 text-accent2" /><span dir="ltr">{s.contact.email}</span></li>
            <li className="flex gap-2"><Clock size={16} className="mt-1 shrink-0 text-accent2" />{s.contact.hours}</li>
          </ul>
          <div className="mt-5 flex gap-2">
            {s.social.map((x) => (
              <a key={x.id} href={x.href} aria-label={x.label} title={x.label} className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-bg2 text-highlight transition hover:border-accent hover:bg-accent hover:text-white"><Icon name={x.icon} size={18} /></a>
            ))}
          </div>
        </div>
        {f.columns.map((c) => (
          <div key={c.title}>
            <h3 className="mb-4 text-sm font-extrabold text-highlight">{c.title}</h3>
            <ul className="space-y-2.5">{c.links.map((l) => <li key={l.label}><Link to={l.href} className="text-sm text-muted transition hover:text-white">{l.label}</Link></li>)}</ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-4 py-5 text-xs text-muted md:flex-row">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">{f.legal.map((l) => <Link key={l} to={l === "شرایط بازگشت کالا" ? "/warranty" : "/rules"} className="hover:text-white">{l}</Link>)}</div>
          <div className="flex gap-2">{f.badges.map((b) => <span key={b.label} className="rounded-lg border border-dashed border-line px-3 py-2">{b.label}</span>)}</div>
          <p>{f.copyright}</p>
        </Container>
      </div>
    </footer>
  );
}
