import type { GalleryItem } from "./types";

/** Case-modding / custom build gallery (editorial layout). MOCK: stock photography of custom builds. */
export const gallery: GalleryItem[] = [
  { id: "g1", title: "پروژه واترکولینگ شیشه‌ای", subtitle: "لوپ اختصاصی با نورپردازی بنفش", image: "gallery/g-liquid.jpg", size: "tall", href: "/shop?category=gaming-pc" },
  { id: "g2", title: "کیس دو‌محفظه‌ای", subtitle: "طراحی داخلی منظم و مدیریت کابل", image: "gallery/g-cooling.jpg", size: "wide", href: "/shop?category=case" },
  { id: "g3", title: "لوپ کاستوم سفید", subtitle: "لوله‌کشی سخت و مایع رنگی", image: "gallery/g-custom-loop.jpg", size: "normal", href: "/shop?category=cooler" },
  { id: "g4", title: "نورپردازی ARGB", subtitle: "هماهنگی رنگ قطعات", image: "gallery/g-rgb-hw.jpg", size: "normal", href: "/shop?category=cooler" },
  { id: "g5", title: "ستاپ پرتقالی کاستوم", subtitle: "ست کامل میز و کیس", image: "gaming-systems/gs-rgb-desk.jpg", size: "wide", href: "/shop?category=gaming-pc" },
  { id: "g6", title: "جزئیات کابل‌کشی", subtitle: "کابل‌های بافته‌شده و تمیز", image: "gallery/g-cooling-detail.jpg", size: "normal", href: "/shop?category=psu" },
];
