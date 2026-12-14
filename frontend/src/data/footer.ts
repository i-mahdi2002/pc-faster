import type { FooterData } from "./types";

export const footer: FooterData = {
  about: "PC FASTER فروشگاه تخصصی سیستم‌های گیمینگ، ورک‌استیشن و قطعات سخت‌افزار. هدف ما ساخت سیستمی سریع‌تر، مرتب‌تر و متناسب با نیاز شماست.",
  columns: [
    { title: "دسترسی سریع", links: [
      { label: "سیستم‌های آماده", href: "/gaming-pcs" },
      { label: "سخت‌افزار", href: "/products" },
      { label: "لوازم جانبی", href: "/products" },
      { label: "گالری کیس مادینگ", href: "/gallery" },
      { label: "مجله و آموزش", href: "/magazine" },
      { label: "تماس با ما", href: "/contact" },
    ]},
    { title: "دسته‌بندی محصولات", links: [
      { label: "کارت گرافیک", href: "/shop?category=gpu" },
      { label: "پردازنده", href: "/shop?category=cpu" },
      { label: "مادربرد", href: "/shop?category=motherboard" },
      { label: "رم و SSD", href: "/shop?category=ram" },
      { label: "مانیتور", href: "/shop?category=monitor" },
    ]},
    { title: "خدمات", links: [
      { label: "اسمبل حرفه‌ای", href: "/services" },
      { label: "تست کارت گرافیک", href: "/services" },
      { label: "بهینه‌سازی سیستم", href: "/services" },
      { label: "مشاوره ساخت سیستم", href: "/services" },
    ]},
    { title: "پشتیبانی مشتریان", links: [
      { label: "پیگیری سفارش", href: "/faq" },
      { label: "شرایط گارانتی", href: "/faq" },
      { label: "روش‌های ارسال", href: "/faq" },
      { label: "سوالات متداول", href: "/faq" },
    ]},
  ],
  badges: [{ label: "نماد اعتماد (جایگاه نمونه)" }, { label: "ساماندهی (جایگاه نمونه)" }],
  legal: ["قوانین و مقررات", "حریم خصوصی", "شرایط بازگشت کالا"],
  copyright: "© تمامی حقوق برای PC FASTER محفوظ است. (نسخه نمایشی — فاز ۱)",
};
