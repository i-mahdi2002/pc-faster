import type { Service } from "./types";

/** Service blocks. Only services PC FASTER intends to offer; text is a draft for the client to confirm. */
export const services: Service[] = [
  { id: "assembly", title: "اسمبل حرفه‌ای سیستم", description: "مونتاژ تمیز با مدیریت کابل و بررسی دقیق سازگاری قطعات.", image: "services/sv-assembly.jpg", icon: "wrench", href: "/#services" },
  { id: "gpu-test", title: "تست کارت گرافیک", description: "بررسی عملکرد، دما و پایداری کارت گرافیک پیش از تحویل.", image: "products/gpu-4.jpg", icon: "gauge", href: "/#services" },
  { id: "optimize", title: "بهینه‌سازی سیستم", description: "تنظیم بایوس، خنک‌کاری و نرم‌افزار برای عملکرد بهتر.", image: "services/sv-motherboard.jpg", icon: "sliders", href: "/#services" },
  { id: "benchmark", title: "بنچمارک و گزارش", description: "اجرای تست‌های استاندارد و ارائه گزارش عملکرد سیستم.", image: "monitors/mon-edit.jpg", icon: "bar-chart", href: "/#services" },
  { id: "consult", title: "مشاوره ساخت سیستم", description: "انتخاب قطعات متناسب با بودجه و نوع کاربری با کارشناس فنی.", image: "services/sv-cpu.jpg", icon: "headset", href: "/#services" },
];
