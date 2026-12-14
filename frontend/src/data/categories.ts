import type { Category } from "./types";

/** Product categories (flat list with optional parentId). Ids are referenced by products & navigation. */
export const categories: Category[] = [
  { id: "gaming-pc", slug: "gaming-pc", title: "سیستم گیمینگ", subtitle: "آماده و اسمبل‌شده برای بازی", image: "gaming-systems/gs-led-fans.jpg", icon: "gamepad-2" },
  { id: "workstation", slug: "workstation", title: "ورک‌استیشن و رندر", subtitle: "برای کار حرفه‌ای و خلاقانه", image: "workstations/ws-editor.jpg", icon: "cpu" },
  { id: "gpu", slug: "gpu", title: "کارت گرافیک", image: "products/gpu-3.jpg", icon: "gpu" },
  { id: "cpu", slug: "cpu", title: "پردازنده", image: "products/cpu-ryzen.jpg", icon: "cpu" },
  { id: "motherboard", slug: "motherboard", title: "مادربرد", image: "products/mb-ryzen.jpg", icon: "circuit-board" },
  { id: "ram", slug: "ram", title: "حافظه رم", image: "products/ram-2.jpg", icon: "memory-stick" },
  { id: "ssd", slug: "ssd", title: "حافظه SSD", image: "products/ssd-1.jpg", icon: "hard-drive" },
  { id: "cooler", slug: "cooler", title: "خنک‌کننده", image: "products/cooler-1.jpg", icon: "fan" },
  { id: "case", slug: "case", title: "کیس کامپیوتر", image: "gallery/g-glass.jpg", icon: "box" },
  { id: "psu", slug: "psu", title: "منبع تغذیه", image: "gallery/g-cooling-detail.jpg", icon: "zap" },
  { id: "monitor", slug: "monitor", title: "مانیتور", image: "monitors/mon-curved-rgb.jpg", icon: "monitor" },
  { id: "mouse", slug: "mouse", title: "موس گیمینگ", image: "accessories/mouse-acer.jpg", icon: "mouse" },
  { id: "keyboard", slug: "keyboard", title: "کیبورد", image: "accessories/kb-purple.jpg", icon: "keyboard" },
  { id: "headset", slug: "headset", title: "هدست", image: "accessories/headset-white.jpg", icon: "headphones" },
  { id: "mousepad", slug: "mousepad", title: "موس‌پد", image: "accessories/mousepad.jpg", icon: "layout-grid" },
  { id: "streaming", slug: "streaming", title: "تجهیزات استریم", image: "accessories/mic-2.jpg", icon: "mic" },
];

/** Groups used for filters / storefront tiles */
export const categoryGroups = {
  systems: ["gaming-pc", "workstation"],
  components: ["gpu", "cpu", "motherboard", "ram", "ssd", "cooler", "case", "psu"],
  accessories: ["mouse", "keyboard", "headset", "mousepad", "streaming"],
  monitors: ["monitor"],
};
