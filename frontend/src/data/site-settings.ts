import type { SiteSettings } from "./types";

/** Global store settings — editable later from the admin panel. Contact data below is PLACEHOLDER. */
export const siteSettings: SiteSettings = {
  name: "PC FASTER",
  domain: "pcfaster.ir",
  tagline: "سیستم‌های گیمینگ، ورک‌استیشن و سخت‌افزار",
  logo: "logo/logo.svg",
  announcement: "مشاوره رایگان انتخاب قطعات و طراحی سیستم اختصاصی — با کارشناسان PC FASTER در تماس باشید",
  // Admin-ready content: title, copy, image, destination and visibility will be editable in the separate admin panel.
  promoBanner: { enabled: true, title: "قدرت بیشتر، انتخاب هوشمندانه‌تر", description: "پیشنهادهای ویژه قطعات و سیستم‌های اسمبل‌شده PC FASTER", href: "/special-editions", actionLabel: "مشاهده پیشنهادها" },
  contact: {
    phones: ["۰۲۱-۰۰۰۰۰۰۰۰", "۰۲۱-۰۰۰۰۰۰۰۱"],
    whatsapp: "۰۹۱۲۰۰۰۰۰۰۰",
    email: "info@pcfaster.ir",
    address: "تهران، خیابان نمونه، پلاک ۰۰ (آدرس نمونه — جایگزین شود)",
    hours: "شنبه تا پنجشنبه، ۱۰ تا ۱۹",
  },
  social: [
    { id: "instagram", label: "اینستاگرام", href: "#", icon: "instagram" },
    { id: "youtube", label: "یوتیوب", href: "#", icon: "youtube" },
    { id: "telegram", label: "تلگرام", href: "#", icon: "send" },
    { id: "whatsapp", label: "واتس‌اپ", href: "#", icon: "message-circle" },
  ],
  theme: {
    bg: "#0D0B13", bg2: "#15111D", surface: "#1C1726", accent: "#8651F5", accent2: "#B17AFF",
    highlight: "#D8C0FF", text: "#F7F4FC", muted: "#AAA2B6", line: "#342B43",
  },
  currency: "تومان",
};
