import type { HomepageSection } from "./types";

/**
 * Homepage layout definition. The admin panel will later edit/reorder/hide these records.
 * Rendering = sort by `order`, filter `visible`, map `type` → component (see components/sections/registry).
 * Order follows the PCMOD-inspired composition: hero → categories → services → workstation/gaming →
 * new products → custom PCs → 3D showcase → modding gallery → monitors → warranty → accessories.
 */
export const homepageSections: HomepageSection[] = [
  {
    id: "hero", type: "hero", visible: true, order: 10, background: "darker",
    content: {
      slides: [
        { id: "s1", kind: "scene", scene: "pc", eyebrow: "PC FASTER • سیستم‌های ادیشن", title: "سیستمی که سریع‌تر از انتظارت است", text: "گیمینگ، رندر و تدوین؛ قطعات سازگار، اسمبل تمیز و تست‌شده — آماده برای ارتقا.", cta: { label: "مشاهده سیستم‌های آماده", href: "/shop?group=systems" }, cta2: { label: "طراحی سیستم اختصاصی", href: "/#services" } },
        { id: "s2", kind: "image", image: "gaming-systems/gs-rgb-closeup.jpg", eyebrow: "سیستم‌های گیمینگ", title: "قدرت بی‌وقفه برای بازی‌های نسل جدید", text: "ترکیب‌های متعادل پردازنده و کارت گرافیک با خنک‌کاری مایع و نورپردازی ARGB.", cta: { label: "خرید سیستم گیمینگ", href: "/shop?category=gaming-pc" } },
        { id: "s3", kind: "image", image: "gallery/g-liquid.jpg", eyebrow: "گالری کیس مادینگ", title: "هنر واترکولینگ و کیس مادینگ", text: "پروژه‌های اختصاصی با لوپ سفارشی و جزئیات دقیق.", cta: { label: "مشاهده گالری", href: "/#modding" } },
        { id: "s4", kind: "image", image: "workstations/ws-editor.jpg", eyebrow: "ورک‌استیشن", title: "ایستگاه کاری برای خلاقان حرفه‌ای", text: "رندر، تدوین و طراحی سه‌بعدی بدون وقفه.", cta: { label: "ورک‌استیشن‌ها", href: "/shop?category=workstation" } },
      ],
    },
  },
  {
    id: "categories", type: "categoryShowcase", visible: true, order: 20, background: "darker",
    title: "دسته‌بندی محصولات PC FASTER", subtitle: "از سیستم‌های آماده تا قطعات تخصصی و تجهیزات مادینگ",
    content: {
      tiles: [
        { categoryId: "gaming-pc", title: "سیستم گیمینگ", subtitle: "سیستم‌های آماده و اسمبل‌شده", image: "gaming-systems/gs-rgb-dark.jpg" },
        { categoryId: "workstation", title: "سیستم رندرینگ", subtitle: "ورک‌استیشن‌های حرفه‌ای", image: "workstations/ws-editor.jpg" },
        { title: "قطعات کامپیوتر", subtitle: "پردازنده، گرافیک و قطعات اصلی", image: "products/gpu-1.jpg", href: "/shop?group=components" },
        { title: "لوازم جانبی", subtitle: "کیبورد، موس و هدست", image: "accessories/mouse-headphones.jpg", href: "/shop?group=accessories" },
        { title: "کیس مادینگ", subtitle: "کیس‌های خاص و کاستوم", image: "gaming-systems/gs-nzxt.jpg", href: "/shop?category=case" },
        { title: "کاستوم واترکولینگ", subtitle: "خنک‌کاری مایع اختصاصی", image: "gallery/g-custom-loop.jpg", href: "/shop?category=cooler" },
      ],
    },
  },
  {
    id: "services", type: "servicesShowcase", visible: true, order: 30, background: "dark",
    title: "خدمات تخصصی PC FASTER", subtitle: "از انتخاب قطعات تا تحویل سیستمی بهینه و تست‌شده",
    content: { serviceIds: ["assembly", "gpu-test", "optimize", "benchmark", "consult"] },
  },
  {
    id: "workstation", type: "promoFeature", visible: true, order: 40, background: "surface",
    title: "ورک‌استیشن حرفه‌ای", subtitle: "WORKSTATION",
    image: "workstations/ws-video.jpg",
    cta: { label: "مشاهده ورک‌استیشن‌ها", href: "/shop?category=workstation" },
    content: {
      layout: "image-start",
      text: "برای رندر سه‌بعدی، تدوین ویدیو، رنگ‌بندی و پروژه‌های سنگین؛ پردازنده‌های چندهسته‌ای، رم زیاد و ذخیره‌سازی سریع با تمرکز بر پایداری در بارکاری طولانی.",
      bullets: ["رندر و انیمیشن سه‌بعدی", "تدوین ویدیو و رنگ‌بندی", "طراحی گرافیک و معماری", "پایداری در کار طولانی‌مدت"],
      stats: [{ value: "128GB", label: "ظرفیت رم" }, { value: "NVMe", label: "ذخیره‌سازی سریع" }, { value: "RTX", label: "شتاب‌دهی رندر" }],
    },
  },
  {
    id: "gaming", type: "promoFeature", visible: true, order: 50, background: "darker",
    title: "گیمینگ بدون محدودیت", subtitle: "GAMING",
    image: "gaming-systems/gs-nzxt.jpg",
    cta: { label: "مشاهده سیستم‌های گیمینگ", href: "/shop?category=gaming-pc" },
    content: {
      layout: "image-end",
      text: "فریم‌ریت بالا، تاخیر کم و ظاهری که هنگام بازی هم خودنمایی می‌کند. سیستم‌های گیمینگ PC FASTER با خنک‌کاری قوی و نورپردازی هماهنگ ساخته می‌شوند.",
      bullets: ["تعادل پردازنده و کارت گرافیک", "خنک‌کاری مایع و هوایی", "نورپردازی ARGB هماهنگ", "آماده ارتقای آینده"],
      stats: [{ value: "144+", label: "فریم در ثانیه" }, { value: "QHD", label: "رزولوشن هدف" }, { value: "ARGB", label: "نورپردازی" }],
    },
  },
  {
    id: "new-products", type: "productCarousel", visible: true, order: 60, background: "paper",
    title: "تازه‌های PC FASTER", subtitle: "جدیدترین محصولات اضافه‌شده به فروشگاه",
    cta: { label: "مشاهده همه", href: "/shop?sort=newest" },
    productQuery: { tag: "new", limit: 12 },
  },
  {
    id: "custom-builds", type: "customBuilds", visible: true, order: 70, background: "darker",
    title: "سیستم‌های ادیشن و کاستوم", subtitle: "نسخه‌های ویژه طراحی‌شده توسط تیم PC FASTER",
    cta: { label: "همه سیستم‌های ویژه", href: "/shop?category=gaming-pc" },
    productQuery: { ids: ["sys-nebula", "sys-voltage", "sys-aurora", "sys-phantom"] },
  },
  {
    id: "showcase-3d", type: "hardware3d", visible: false, order: 80, background: "dark",
    title: "نگاهی نزدیک به قلب سیستم", subtitle: "SHOWCASE",
    cta: { label: "مشاهده کارت‌های گرافیک", href: "/shop?category=gpu" },
    content: {
      scene: "gpu",
      text: "کارت گرافیک را بچرخانید و ببینید چطور خنک‌کاری، طراحی و قدرت پردازش کنار هم قرار می‌گیرند.",
      hotspots: [
        { label: "خنک‌کاری سه‌فن", value: "جریان هوای بیشتر" },
        { label: "بدنه آلومینیومی", value: "انتقال حرارت بهتر" },
        { label: "نورپردازی ARGB", value: "هماهنگ با کیس" },
      ],
      productQuery: { ids: ["gpu-rtx-a", "gpu-rtx-b", "gpu-rtx-c"] },
    },
  },
  {
    id: "modding", type: "moddingGallery", visible: true, order: 90, background: "darker",
    title: "گالری کیس مادینگ و ساخت سیستم", subtitle: "پروژه‌هایی که با دقت و ذوق ساخته می‌شوند",
    cta: { label: "سفارش پروژه اختصاصی", href: "/#services" },
    content: { galleryIds: ["g1", "g2", "g3", "g4", "g5"] },
  },
  {
    id: "monitors", type: "monitorShowcase", visible: true, order: 100, background: "paper",
    title: "مانیتور", subtitle: "نمایشگرهای گیمینگ، اولترا‌واید و حرفه‌ای",
    image: "monitors/mon-racing.jpg",
    cta: { label: "همه مانیتورها", href: "/shop?category=monitor" },
    productQuery: { category: "monitor", limit: 8 },
    content: { bannerTitle: "تصویری که غرق‌تان می‌کند", bannerText: "از ۲۷ اینچ ۲۴۰Hz تا اولتراواید ۴۹ اینچ" },
  },
  {
    id: "trust", type: "trust", visible: true, order: 110, background: "surface",
    title: "خرید مطمئن از PC FASTER", subtitle: "اعتماد مشتری، اولویت ماست",
    content: {
      items: [
        { icon: "shield-check", title: "گارانتی", text: "کالاها با گارانتی معتبر عرضه می‌شوند؛ جزئیات هر محصول در صفحه همان کالا اعلام می‌شود." },
        { icon: "badge-check", title: "اصالت کالا", text: "تأمین قطعات از منابع معتبر و بررسی اصالت پیش از ارسال." },
        { icon: "life-buoy", title: "پشتیبانی فنی", text: "تیم فنی برای راهنمایی در نصب، سازگاری و عیب‌یابی در کنار شماست." },
        { icon: "messages-square", title: "مشاوره حرفه‌ای", text: "کمک در انتخاب قطعات بر اساس بودجه و نوع استفاده." },
        { icon: "truck", title: "ارسال", text: "بسته‌بندی ایمن و ارسال به سراسر کشور؛ شرایط و هزینه در زمان ثبت سفارش نمایش داده می‌شود." },
      ],
    },
  },
  {
    id: "accessories", type: "accessories", visible: true, order: 120, background: "paper",
    title: "لوازم جانبی گیمینگ", subtitle: "ستاپ را کامل کنید",
    cta: { label: "همه لوازم جانبی", href: "/shop?group=accessories" },
    productQuery: { category: ["mouse", "keyboard", "headset", "mousepad", "streaming"], limit: 12 },
    content: { categoryIds: ["mouse", "keyboard", "headset", "mousepad", "streaming"] },
  },
];
