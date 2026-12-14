import type { Product } from "./types";

/**
 * Ready-made systems (gaming + workstation + special editions).
 * MOCK DATA: names/specs/prices are placeholders; photos are stock images of custom PC builds.
 */
const sys = (
  id: string, name: string, model: string, category: "gaming-pc" | "workstation", image: string,
  price: number, specs: [string, string][], extra: Partial<Product> = {},
): Product => ({
  id, slug: id, name, brand: "PC FASTER", model, category, image,
  price, availability: "in-stock", tags: [],
  specs: specs.map(([label, value]) => ({ label, value })),
  ...extra,
});

export const gamingSystems: Product[] = [
  sys("sys-nebula", "سیستم گیمینگ PC FASTER | Nebula", "FST-G-NEB", "gaming-pc", "gaming-systems/gs-led-fans.jpg", 118000000,
    [["پردازنده", "Core i7 (سری K)"], ["کارت گرافیک", "RTX سری ۴۰۷۰"], ["رم", "۳۲ گیگابایت DDR5"], ["ذخیره‌سازی", "SSD NVMe یک ترابایت"], ["خنک‌کننده", "واترکولر ۳۶۰ میلی‌متر"]],
    { tags: ["featured", "new", "custom"], edition: "Nebula Edition", discountPercent: 4, summary: "سیستم گیمینگ رده‌بالا با کیس شیشه‌ای و نورپردازی ARGB." }),
  sys("sys-voltage", "سیستم گیمینگ PC FASTER | Voltage", "FST-G-VLT", "gaming-pc", "gaming-systems/gs-nzxt.jpg", 96500000,
    [["پردازنده", "Ryzen 7 سری X3D"], ["کارت گرافیک", "RTX سری ۴۰۶۰ Ti"], ["رم", "۳۲ گیگابایت DDR5"], ["ذخیره‌سازی", "SSD NVMe یک ترابایت"], ["خنک‌کننده", "واترکولر ۲۸۰ میلی‌متر"]],
    { tags: ["featured", "new", "custom"], edition: "Voltage Edition" }),
  sys("sys-phantom", "سیستم گیمینگ PC FASTER | Phantom", "FST-G-PHN", "gaming-pc", "gaming-systems/gs-blue-led.jpg", 74900000,
    [["پردازنده", "Core i5 سری K"], ["کارت گرافیک", "RTX سری ۴۰۶۰"], ["رم", "۱۶ گیگابایت DDR5"], ["ذخیره‌سازی", "SSD NVMe ۵۱۲ گیگابایت"], ["خنک‌کننده", "واترکولر ۲۴۰ میلی‌متر"]],
    { tags: ["bestseller", "custom"], edition: "Phantom Edition", discountPercent: 7 }),
  sys("sys-aurora", "سیستم گیمینگ PC FASTER | Aurora", "FST-G-AUR", "gaming-pc", "gaming-systems/gs-rgb-closeup.jpg", 132000000,
    [["پردازنده", "Core i9 سری K"], ["کارت گرافیک", "RTX سری ۴۰۸۰"], ["رم", "۶۴ گیگابایت DDR5"], ["ذخیره‌سازی", "SSD NVMe دو ترابایت"], ["خنک‌کننده", "واترکولر ۳۶۰ میلی‌متر LCD"]],
    { tags: ["featured", "custom"], edition: "Aurora Edition", availability: "low-stock" }),
  sys("sys-eclipse", "سیستم گیمینگ PC FASTER | Eclipse", "FST-G-ECL", "gaming-pc", "gaming-systems/gs-dark-room.jpg", 88000000,
    [["پردازنده", "Ryzen 7"], ["کارت گرافیک", "RX سری ۷۸۰۰"], ["رم", "۳۲ گیگابایت DDR5"], ["ذخیره‌سازی", "SSD NVMe یک ترابایت"], ["خنک‌کننده", "هوایی دو برجی"]],
    { tags: ["custom", "promo"], edition: "Eclipse Edition", discountPercent: 5 }),
  sys("sys-vortex", "سیستم گیمینگ PC FASTER | Vortex", "FST-G-VRX", "gaming-pc", "gaming-systems/gs-rgb-dark.jpg", 61500000,
    [["پردازنده", "Ryzen 5"], ["کارت گرافیک", "RTX سری ۴۰۶۰"], ["رم", "۱۶ گیگابایت DDR5"], ["ذخیره‌سازی", "SSD NVMe ۵۱۲ گیگابایت"]],
    { tags: ["new"], availability: "preorder" }),
  sys("ws-render-pro", "ورک‌استیشن رندر PC FASTER | Render Pro", "FST-W-RP1", "workstation", "workstations/ws-editor.jpg", 189000000,
    [["پردازنده", "Ryzen 9 / ۱۶ هسته"], ["کارت گرافیک", "RTX سری ۴۰۹۰"], ["رم", "۱۲۸ گیگابایت DDR5"], ["ذخیره‌سازی", "SSD NVMe چهار ترابایت"], ["کاربری", "رندر سه‌بعدی و تدوین"]],
    { tags: ["featured", "new"], edition: "Studio" }),
  sys("ws-edit-plus", "ورک‌استیشن تدوین PC FASTER | Edit Plus", "FST-W-EP2", "workstation", "workstations/ws-video.jpg", 104000000,
    [["پردازنده", "Core i9"], ["کارت گرافیک", "RTX سری ۴۰۷۰ Ti"], ["رم", "۶۴ گیگابایت DDR5"], ["ذخیره‌سازی", "SSD NVMe دو ترابایت"], ["کاربری", "تدوین ویدیو و رنگ‌بندی"]],
    { tags: ["bestseller"], discountPercent: 3 }),
  sys("ws-design", "ورک‌استیشن طراحی PC FASTER | Design", "FST-W-DS3", "workstation", "workstations/ws-curved-edit.jpg", 72000000,
    [["پردازنده", "Ryzen 7"], ["کارت گرافیک", "RTX سری ۴۰۶۰"], ["رم", "۳۲ گیگابایت DDR5"], ["ذخیره‌سازی", "SSD NVMe یک ترابایت"], ["کاربری", "گرافیک و معماری"]],
    { tags: ["promo"], discountPercent: 6 }),
];
