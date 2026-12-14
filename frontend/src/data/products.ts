import type { Product, ProductQuery } from "./types";
import { gamingSystems } from "./gaming-systems";

/**
 * Hardware & accessory catalog — MOCK DATA (placeholder names/prices; stock photography).
 * Replace by a PHP endpoint returning Product[] (see types.ts).
 */
const h = (
  id: string, name: string, brand: string, model: string, category: string, image: string, price: number,
  specs: [string, string][] = [], extra: Partial<Product> = {},
): Product => ({
  id, slug: id, name, brand, model, category, image, price,
  availability: "in-stock", tags: [],
  specs: specs.map(([label, value]) => ({ label, value })),
  ...extra,
});

const pcmodImports: Product[] = [
  h("pcmod-hyte-x50-air", "کیس HYTE X50 Air – Pitch Black", "HYTE", "CS-HYTE-X50A-BB", "case", "https://pcmod.ir/wp-content/uploads/2026/11/HYTE-X50-Air-Pitch-Black-2.jpg", 40700000,
    [["فرم ظاهری", "Mid Tower"], ["سازگاری مادربرد", "ATX / E-ATX / Micro-ATX / ITX"], ["حداکثر طول کارت گرافیک", "۴۳۰ میلی‌متر"], ["حداکثر ارتفاع خنک‌کننده", "۱۷۰ میلی‌متر"], ["تعداد فن قابل نصب", "۱۰ عدد"], ["درگاه USB-C", "۲ عدد"]],
    { tags:["new","featured"], gallery:["https://pcmod.ir/wp-content/uploads/2026/11/HYTE-X50-Air-Pitch-Black-1.jpg"], summary:"کیس Mid Tower با پنل‌های مشبک، پشتیبانی از کارت گرافیک تا ۴۳۰ میلی‌متر و امکان نصب حداکثر ۱۰ فن. اطلاعات و قیمت اولیه از صفحه محصول PCMod برداشت شده و باید پیش از فروش توسط PC FASTER تأیید شود." }),
  h("pcmod-rog-x870e-neo", "مادربرد ASUS ROG STRIX X870E-E GAMING WIFI7 NEO", "ASUS", "ROG-STRIX-X870E-E-WIFI7-NEO", "motherboard", "https://pcmod.ir/wp-content/uploads/2026/11/ASUS-ROG-STRIX-X870E-E-GAMING-WIFI7-NEO-9.webp", 141000000,
    [["سوکت و چیپست", "AMD AM5 / X870E"], ["پردازنده‌های سازگار", "Ryzen 7000 / 8000 / 9000"], ["حافظه", "۴ اسلات DDR5 تا ۲۵۶ گیگابایت"], ["اسلات M.2", "۵ عدد (۲ عدد PCIe 5.0)"], ["شبکه", "۵Gb Ethernet / Wi-Fi 7"], ["USB4", "۲ درگاه ۴۰Gbps"], ["فرم فاکتور", "ATX"]],
    { tags:["new","featured"], gallery:["https://pcmod.ir/wp-content/uploads/2026/11/ASUS-ROG-STRIX-X870E-E-GAMING-WIFI7-NEO-1.webp"], summary:"مادربرد رده‌بالای AM5 با چیپست X870E، پشتیبانی از حافظه DDR5 تا ۲۵۶ گیگابایت، پنج اسلات M.2 و Wi-Fi 7. اطلاعات و قیمت اولیه از صفحه محصول PCMod برداشت شده و باید پیش از فروش توسط PC FASTER تأیید شود." }),
];

const hardware: Product[] = [
  h("gpu-rtx-a", "کارت گرافیک ایسوس مدل TUF RTX 4070 Ti OC", "ASUS", "TUF-RTX4070TI-O12G", "gpu", "products/gpu-1.jpg", 58900000,
    [["حافظه", "۱۲ گیگابایت GDDR6X"], ["خنک‌کننده", "سه فن"], ["رابط", "PCIe 4.0"]], { tags: ["new", "featured"] }),
  h("gpu-rtx-b", "کارت گرافیک ام‌اس‌آی مدل Gaming X Trio RTX 4080", "MSI", "RTX4080-GXT-16G", "gpu", "products/gpu-2.jpg", 89500000,
    [["حافظه", "۱۶ گیگابایت GDDR6X"], ["خنک‌کننده", "سه فن"], ["رابط", "PCIe 4.0"]], { tags: ["new", "featured"], discountPercent: 5 }),
  h("gpu-rtx-c", "کارت گرافیک گیگابایت مدل AORUS RTX 4090", "GIGABYTE", "AORUS-RTX4090-24G", "gpu", "products/gpu-3.jpg", 165000000,
    [["حافظه", "۲۴ گیگابایت GDDR6X"], ["خنک‌کننده", "سه فن"], ["رابط", "PCIe 4.0"]], { tags: ["featured", "promo"], availability: "low-stock" }),
  h("gpu-rtx-d", "کارت گرافیک زوتک مدل Twin Edge RTX 4060", "ZOTAC", "ZT-4060-TE-8G", "gpu", "products/gpu-4.jpg", 19900000,
    [["حافظه", "۸ گیگابایت GDDR6"], ["خنک‌کننده", "دو فن"], ["رابط", "PCIe 4.0"]], { tags: ["bestseller", "new"] }),
  h("gpu-rtx-e", "کارت گرافیک پالیت مدل GameRock RTX 4070", "PALIT", "GR-4070-12G", "gpu", "products/gpu-5.jpg", 41500000,
    [["حافظه", "۱۲ گیگابایت GDDR6X"], ["خنک‌کننده", "سه فن"]], { tags: ["promo"], discountPercent: 8 }),
  h("gpu-rtx-f", "کارت گرافیک ای‌اف‌جی‌ایکس مدل XC3 RTX 3080", "EVGA", "XC3-3080-10G", "gpu", "products/gpu-6.jpg", 36000000,
    [["حافظه", "۱۰ گیگابایت GDDR6X"], ["خنک‌کننده", "سه فن"]], { availability: "out-of-stock" }),

  h("cpu-r7", "پردازنده ای‌ام‌دی مدل Ryzen 7 9700X", "AMD", "Ryzen 7 9700X", "cpu", "products/cpu-ryzen.jpg", 24800000,
    [["هسته/نخ", "۸ / ۱۶"], ["سوکت", "AM5"], ["فرکانس", "تا ۵.۵ گیگاهرتز"]], { tags: ["new", "featured"] }),
  h("cpu-i7", "پردازنده اینتل مدل Core i7-14700K", "INTEL", "i7-14700K", "cpu", "products/cpu-chip.jpg", 21900000,
    [["هسته/نخ", "۲۰ / ۲۸"], ["سوکت", "LGA1700"], ["فرکانس", "تا ۵.۶ گیگاهرتز"]], { tags: ["bestseller"], discountPercent: 4 }),

  h("mb-x670", "مادربرد ایسوس مدل ROG STRIX X670E-E GAMING WIFI", "ASUS", "X670E-E", "motherboard", "products/mb-ryzen.jpg", 26500000,
    [["سوکت", "AM5"], ["چیپ‌ست", "X670E"], ["رم", "DDR5"]], { tags: ["new"] }),
  h("mb-z790", "مادربرد ام‌اس‌آی مدل MPG Z790 EDGE WIFI", "MSI", "Z790-EDGE", "motherboard", "products/mb-intel.jpg", 17200000,
    [["سوکت", "LGA1700"], ["چیپ‌ست", "Z790"], ["رم", "DDR5"]], { tags: ["promo"], discountPercent: 6 }),

  h("ram-xpg", "رم ایکس‌پی‌جی مدل Lancer DDR5 32GB (2×16) 6000MHz", "XPG", "Lancer-D5-6000", "ram", "products/ram-1.jpg", 7400000,
    [["ظرفیت", "۳۲ گیگابایت"], ["فرکانس", "۶۰۰۰ مگاهرتز"], ["نوع", "DDR5"]], { tags: ["bestseller"] }),
  h("ram-tf", "رم تی‌فورس مدل Delta RGB DDR5 32GB 6400MHz", "T-FORCE", "Delta-RGB-6400", "ram", "products/ram-2.jpg", 8900000,
    [["ظرفیت", "۳۲ گیگابایت"], ["فرکانس", "۶۴۰۰ مگاهرتز"], ["نورپردازی", "RGB"]], { tags: ["new", "featured"] }),

  h("ssd-fc", "حافظه SSD سیگیت مدل FireCuda 530 یک ترابایت", "SEAGATE", "FireCuda-530-1T", "ssd", "products/ssd-2.jpg", 8300000,
    [["ظرفیت", "۱ ترابایت"], ["رابط", "NVMe Gen4"], ["فرم", "M.2 2280"]], { tags: ["bestseller"], discountPercent: 3 }),
  h("ssd-nv", "حافظه SSD مدل NVMe Gen4 دو ترابایت", "SEAGATE", "FireCuda-520-2T", "ssd", "products/ssd-1.jpg", 14900000,
    [["ظرفیت", "۲ ترابایت"], ["رابط", "NVMe Gen4"]], { tags: ["new"] }),

  h("cool-aio", "واترکولر پردازنده سه‌فن ۳۶۰ میلی‌متر مدل Liquid 360", "PC FASTER", "AIO-360-ARGB", "cooler", "products/cooler-1.jpg", 9800000,
    [["رادیاتور", "۳۶۰ میلی‌متر"], ["نورپردازی", "ARGB"], ["سوکت‌ها", "AM5 / LGA1700"]], { tags: ["featured", "promo"], discountPercent: 10 }),
  h("case-glass", "کیس گیمینگ شیشه‌ای مدل Dual Chamber ATX", "PC FASTER", "DC-ATX-01", "case", "gaming-systems/gs-nzxt.jpg", 8600000,
    [["فرم", "Mid Tower"], ["پنل", "شیشه‌ای دوطرفه"], ["پشتیبانی", "ATX / E-ATX"]], { tags: ["new"] }),
  h("case-aqua", "کیس آکواریومی مدل Panorama ATX", "PC FASTER", "PAN-ATX-02", "case", "gaming-systems/gs-blue-led.jpg", 7200000,
    [["فرم", "Mid Tower"], ["پنل", "شیشه‌ای پانوراما"]], { tags: ["bestseller"] }),
  h("psu-850", "منبع تغذیه دیپ‌کول DeepCool PN850D ظرفیت ۸۵۰ وات", "DeepCool", "PN850D", "psu", "gallery/g-cooling-detail.jpg", 6100000,
    [["توان خروجی", "۸۵۰ وات"], ["استاندارد", "ATX 3.1"], ["گواهی راندمان", "80 PLUS Gold"], ["ابعاد", "۱۵۰ × ۱۴۰ × ۸۶ میلی‌متر"], ["فن", "۱۲۰ میلی‌متر"], ["نوع کابل‌کشی", "غیرماژولار"], ["کانکتور جدید GPU", "12V-2x6"]], { tags: ["bestseller"] }),

  // Monitors
  h("mon-34", "مانیتور گیمینگ منحنی ۳۴ اینچ اولترا‌واید ۱۶۵Hz", "MSI", "MAG-342CQR", "monitor", "monitors/mon-curved-rgb.jpg", 21500000,
    [["اندازه", "۳۴ اینچ"], ["پنل", "VA منحنی"], ["نرخ نوسازی", "۱۶۵Hz"], ["رزولوشن", "۳۴۴۰×۱۴۴۰"]], { tags: ["featured", "new"] }),
  h("mon-27", "مانیتور گیمینگ ۲۷ اینچ QHD مدل Odyssey 240Hz", "SAMSUNG", "Odyssey-G5-27", "monitor", "monitors/mon-headset.jpg", 15900000,
    [["اندازه", "۲۷ اینچ"], ["پنل", "VA منحنی"], ["نرخ نوسازی", "۲۴۰Hz"], ["رزولوشن", "۲۵۶۰×۱۴۴۰"]], { tags: ["bestseller"], discountPercent: 7 }),
  h("mon-edit", "مانیتور حرفه‌ای تدوین ۳۲ اینچ 4K", "DELL", "UltraSharp-U3224", "monitor", "monitors/mon-edit.jpg", 33900000,
    [["اندازه", "۳۲ اینچ"], ["پنل", "IPS"], ["رزولوشن", "4K"], ["پوشش رنگ", "۹۹٪ sRGB"]], { tags: ["featured"] }),
  h("mon-home", "مانیتور ۳۴ اینچ ویژه کار و بازی مدل Wide", "LG", "UltraWide-34WQ", "monitor", "monitors/mon-home.jpg", 17800000,
    [["اندازه", "۳۴ اینچ"], ["پنل", "IPS"], ["نرخ نوسازی", "۱۰۰Hz"]], { tags: ["promo"], discountPercent: 9 }),
  h("mon-multi", "مانیتور گیمینگ ۲۷ اینچ ۱۴۴Hz مدل Pro", "GIGABYTE", "G27F-2", "monitor", "monitors/mon-multi.jpg", 10200000,
    [["اندازه", "۲۷ اینچ"], ["پنل", "IPS"], ["نرخ نوسازی", "۱۴۴Hz"]], { tags: ["new"] }),
  h("mon-race", "مانیتور منحنی ۴۹ اینچ سوپر‌اولتراواید", "SAMSUNG", "Odyssey-G9", "monitor", "monitors/mon-racing.jpg", 58000000,
    [["اندازه", "۴۹ اینچ"], ["پنل", "VA منحنی"], ["نرخ نوسازی", "۲۴۰Hz"]], { tags: ["featured"], availability: "low-stock" }),

  // Accessories
  h("mouse-acer", "موس گیمینگ سیمی مدل Nitro RGB", "ACER", "Nitro-M1", "mouse", "accessories/mouse-acer.jpg", 1450000,
    [["سنسور", "۷۲۰۰ DPI"], ["اتصال", "سیمی"]], { tags: ["bestseller"] }),
  h("mouse-rgb", "موس گیمینگ سبک‌وزن مدل Viper", "RAZER", "Viper-Lite", "mouse", "accessories/mouse-rgb.jpg", 3200000,
    [["سنسور", "۲۰۰۰۰ DPI"], ["اتصال", "سیمی"]], { tags: ["new"] }),
  h("kb-purple", "کیبورد مکانیکال ۶۰ درصد مدل Purple Glow", "PC FASTER", "KB-60-PG", "keyboard", "accessories/kb-purple.jpg", 2900000,
    [["سوئیچ", "Red Linear"], ["چیدمان", "۶۰٪"], ["نور", "RGB"]], { tags: ["new", "featured"] }),
  h("kb-rgb", "کیبورد مکانیکال TKL مدل Spectrum", "LOGITECH", "G-Spectrum-TKL", "keyboard", "accessories/kb-rgb.jpg", 4600000,
    [["سوئیچ", "Brown Tactile"], ["چیدمان", "TKL"], ["نور", "RGB"]], { tags: ["bestseller"], discountPercent: 5 }),
  h("kb-black", "کیبورد مکانیکال فول‌سایز مدل Matrix", "CORSAIR", "K70-Matrix", "keyboard", "accessories/kb-black.jpg", 5400000,
    [["سوئیچ", "Red Linear"], ["چیدمان", "فول‌سایز"]], { tags: ["promo"], discountPercent: 12 }),
  h("hs-white", "هدست گیمینگ بی‌سیم سفید مدل Astro", "ASTRO", "A30-W", "headset", "accessories/headset-white.jpg", 7900000,
    [["اتصال", "بی‌سیم"], ["میکروفون", "جداشدنی"]], { tags: ["featured"] }),
  h("hs-over", "هدفون اورایر گیمینگ مدل Studio", "LOGITECH", "G-Studio", "headset", "accessories/mouse-headphones.jpg", 3300000,
    [["اتصال", "سیمی / بی‌سیم"]], { tags: ["new"] }),
  h("pad-xl", "موس‌پد گیمینگ بزرگ مدل Control XL", "PC FASTER", "MP-XL-01", "mousepad", "accessories/mousepad.jpg", 890000,
    [["ابعاد", "۹۰×۴۰ سانتی‌متر"], ["سطح", "بافت پارچه‌ای"]], { tags: ["bestseller"] }),
  h("mic-stream", "میکروفون استودیویی مدل Stream Pro با پاپ‌فیلتر", "TONOR", "TC-Pro", "streaming", "accessories/mic-2.jpg", 2750000,
    [["نوع", "کاندنسر"], ["اتصال", "USB"]], { tags: ["new"] }),
  h("mic-arm", "میکروفون پادکست مدل Broadcast با بازوی رومیزی", "MAONO", "BC-Arm", "streaming", "accessories/mic-1.jpg", 3900000,
    [["نوع", "دینامیک"], ["اتصال", "XLR / USB"]], { tags: ["promo"], discountPercent: 8 }),
];

export const products: Product[] = [...gamingSystems, ...pcmodImports, ...hardware];

// Rich demo catalog: image galleries use bundled project assets. Variant prices,
// stock and warranty values are clearly marked as test data until connected to ERP.
const demoDetails: Record<string, Partial<Product>> = {
  "pcmod-hyte-x50-air": {
    gallery: ["gaming-systems/gs-nzxt.jpg", "gaming-systems/gs-rgb-closeup.jpg", "gaming-systems/gs-blue-led.jpg", "gallery/g-glass.jpg", "gallery/g-rgb-hw.jpg"],
    variants: [
      { id: "black", label: "مشکی", kind: "color", color: "#202027", priceDelta: 0, availability: "in-stock", sku: "X50-BLK" },
      { id: "white", label: "سفید", kind: "color", color: "#e8e8e8", priceDelta: 1200000, availability: "low-stock", sku: "X50-WHT" },
    ],
    warranties: [
      { id: "basic", label: "ضمانت اصالت و سلامت فیزیکی", months: 0, priceDelta: 0, note: "گزینه پایه نمایشی" },
      { id: "18m", label: "گارانتی شرکتی ۱۸ ماهه", months: 18, priceDelta: 650000, note: "قیمت افزوده صرفاً برای تست رابط" },
      { id: "24m", label: "گارانتی شرکتی ۲۴ ماهه", months: 24, priceDelta: 1100000, note: "قیمت افزوده صرفاً برای تست رابط" },
    ], defaultWarrantyId: "18m", contentMode: "demo",
    reviews: [
      { id: "r-case-1", author: "کاربر نمونه", date: "۱۴۰۵/۰۸/۱۲", rating: 5, title: "فضای مناسب برای اسمبل تمیز", body: "این متن نمونه برای نمایش چیدمان دیدگاه‌هاست؛ تجربه خرید واقعی نیست. در نسخه عملی باید فقط دیدگاه ثبت‌شده و تأییدشده نمایش داده شود.", verified: false, demo: true },
      { id: "r-case-2", author: "بازدیدکننده آزمایشی", date: "۱۴۰۵/۰۸/۱۸", rating: 4, title: "ظاهر مدرن و پنل شیشه‌ای", body: "نمونه محتوای آزمایشی برای بررسی طول متن، امتیاز و پاسخ فروشگاه.", verified: false, demo: true },
    ],
    questions: [{ id: "q-case-1", question: "آیا امکان نصب رادیاتور ۳۶۰ میلی‌متری وجود دارد؟", answer: "برای پاسخ قطعی باید دفترچه و چیدمان دقیق فن/رادیاتور همان نسخه بررسی شود. این پاسخ نمونه رابط کاربری است.", demo: true }],
    sourceUrls: ["https://pcmod.ir/"],
  },
  "pcmod-rog-x870e-neo": {
    gallery: ["products/mb-ryzen.jpg", "products/ram-1.jpg", "products/cpu-ryzen.jpg", "gallery/g-rgb-hw.jpg"],
    variants: [
      { id: "standard", label: "نسخه استاندارد", kind: "edition", priceDelta: 0, availability: "in-stock", sku: "X870E-NEO" },
      { id: "bundle", label: "همراه با ماژول Wi-Fi آنتن‌دار اضافه", kind: "edition", priceDelta: 850000, availability: "low-stock", sku: "X870E-NEO-B" },
    ],
    warranties: [
      { id: "36m", label: "گارانتی شرکتی ۳۶ ماهه", months: 36, priceDelta: 0 },
      { id: "60m", label: "گارانتی شرکتی ۶۰ ماهه", months: 60, priceDelta: 1450000 },
    ], defaultWarrantyId: "36m", contentMode: "demo",
    reviews: [{ id: "r-mb-1", author: "کاربر نمونه سخت‌افزار", date: "۱۴۰۵/۰۸/۲۱", rating: 5, title: "امکانات ارتباطی کامل", body: "این دیدگاه ساختگی و صرفاً برای آزمایش نمایش صفحه است؛ تأیید خرید ندارد.", verified: false, demo: true }],
    questions: [{ id: "q-mb-1", question: "این مادربرد با پردازنده‌های Ryzen 9000 سازگار است؟", answer: "طبق صفحه رسمی ASUS از پردازنده‌های Ryzen سری ۹۰۰۰، ۸۰۰۰ و ۷۰۰۰ روی سوکت AM5 پشتیبانی می‌کند. فهرست دقیق CPUهای پشتیبانی‌شده را در صفحه سازنده بررسی کنید.", demo: false }],
    sourceUrls: ["https://rog.asus.com/motherboards/rog-strix/rog-strix-x870e-e-gaming-wifi7-neo/spec/"],
  },
  "cool-aio": {
    gallery: ["products/cooler-1.jpg", "gallery/g-liquid.jpg", "gallery/g-cooling.jpg", "gallery/g-custom-loop.jpg"],
    variants: [
      { id: "black", label: "مشکی ARGB", kind: "color", color: "#24242a", priceDelta: 0, availability: "in-stock", sku: "AIO360-BK" },
      { id: "white", label: "سفید ARGB", kind: "color", color: "#f0f0f0", priceDelta: 450000, availability: "low-stock", sku: "AIO360-WH" },
    ],
    warranties: [{ id: "24m", label: "گارانتی ۲۴ ماهه", months: 24, priceDelta: 0 }, { id: "36m", label: "گارانتی ۳۶ ماهه", months: 36, priceDelta: 700000 }], defaultWarrantyId: "24m", contentMode: "demo",
    reviews: [{ id: "r-aio-1", author: "تست‌کننده نمونه", date: "۱۴۰۵/۰۷/۲۹", rating: 4, title: "نمای ظاهری جذاب", body: "متن نمونه برای تست دیدگاه؛ این محصول و نظر تا زمان اتصال موجودی و ثبت خرید واقعی، آزمایشی است.", verified: false, demo: true }],
    sourceUrls: ["https://www.deepcool.com/"],
  },
  "case-glass": {
    gallery: ["gaming-systems/gs-nzxt.jpg", "gaming-systems/gs-rgb-dark.jpg", "gaming-systems/gs-rgb-closeup.jpg", "gaming-systems/gs-led-fans.jpg", "gallery/g-glass.jpg"],
    variants: [
      { id: "black", label: "مشکی", kind: "color", color: "#202027", priceDelta: 0, availability: "in-stock", sku: "DC-ATX-BK" },
      { id: "white", label: "سفید", kind: "color", color: "#ededed", priceDelta: 550000, availability: "in-stock", sku: "DC-ATX-WH" },
    ],
    warranties: [{ id: "basic", label: "ضمانت اصالت و سلامت فیزیکی", months: 0, priceDelta: 0 }, { id: "18m", label: "گارانتی ۱۸ ماهه", months: 18, priceDelta: 350000 }], defaultWarrantyId: "basic", contentMode: "demo",
    reviews: [{ id: "r-case-demo", author: "بازدیدکننده آزمایشی", date: "۱۴۰۵/۰۸/۰۲", rating: 5, title: "فضای مناسب برای قطعات بزرگ", body: "این نظر فقط برای تست نمایش و چیدمان بخش نظرات تولید شده است.", verified: false, demo: true }],
  },
  "psu-850": {
    gallery: ["gallery/g-cooling-detail.jpg", "gallery/g-rgb-hw.jpg", "products/cooler-1.jpg"],
    variants: [{ id: "850w", label: "۸۵۰ وات", kind: "edition", priceDelta: 0, availability: "in-stock", sku: "PN850D-DEMO" }],
    warranties: [{ id: "36m", label: "گارانتی ۳۶ ماهه", months: 36, priceDelta: 0 }], defaultWarrantyId: "36m", contentMode: "demo",
    sourceUrls: ["https://www.deepcool.com/products/PowerSupplyUnits/powersupplyunits/PN850D-ATX3.1-Direct-Power-Supply/2024/17962.shtml"],
  },
};

for (const product of products) {
  const detail = demoDetails[product.id];
  if (detail) Object.assign(product, detail);
  if (!product.gallery?.length) {
    const categoryImages: Record<string, string[]> = {
      gpu: ["products/gpu-1.jpg", "products/gpu-2.jpg", "products/gpu-3.jpg"],
      cpu: ["products/cpu-ryzen.jpg", "products/cpu-chip.jpg"],
      motherboard: ["products/mb-ryzen.jpg", "products/mb-intel.jpg", "gallery/g-rgb-hw.jpg"],
      ram: ["products/ram-1.jpg", "products/ram-2.jpg"],
      ssd: ["products/ssd-1.jpg", "products/ssd-2.jpg"],
      monitor: ["monitors/mon-curved-rgb.jpg", "monitors/mon-edit.jpg", "monitors/mon-racing.jpg"],
      mouse: ["accessories/mouse-acer.jpg", "accessories/mouse-rgb.jpg"],
      keyboard: ["accessories/kb-black.jpg", "accessories/kb-purple.jpg", "accessories/kb-rgb.jpg"],
      headset: ["accessories/headset-white.jpg", "accessories/mouse-headphones.jpg"],
      case: ["gaming-systems/gs-nzxt.jpg", "gaming-systems/gs-blue-led.jpg", "gaming-systems/gs-rgb-dark.jpg", "gallery/g-glass.jpg"],
      "gaming-pc": ["gaming-systems/gs-led-fans.jpg", "gaming-systems/gs-rgb-dark.jpg", "gaming-systems/gs-rgb-closeup.jpg", "gaming-systems/gs-dark-room.jpg"],
      workstation: ["workstations/ws-editor.jpg", "workstations/ws-video.jpg", "workstations/ws-curved-edit.jpg"],
      psu: ["gallery/g-cooling-detail.jpg", "gallery/g-rgb-hw.jpg"],
      cooler: ["products/cooler-1.jpg", "gallery/g-liquid.jpg", "gallery/g-cooling.jpg"],
      mousepad: ["accessories/mousepad.jpg", "accessories/kb-black.jpg"],
      streaming: ["accessories/mic-1.jpg", "accessories/mic-2.jpg"],
    };
    product.gallery = (categoryImages[product.category] ?? [product.image]).filter((image, index, list) => image !== product.image && list.indexOf(image) === index).slice(0, 3);
  }
  product.contentMode ??= "demo";
  product.warranties ??= [
    { id: "demo-12m", label: "گارانتی نمونه ۱۲ ماهه", months: 12, priceDelta: 0, note: "صرفاً برای آزمایش انتخاب گارانتی؛ قرارداد واقعی نیست" },
    { id: "demo-18m", label: "گارانتی نمونه ۱۸ ماهه", months: 18, priceDelta: 350000, note: "قیمت افزوده و مدت گارانتی آزمایشی است" },
    { id: "demo-24m", label: "گارانتی نمونه ۲۴ ماهه", months: 24, priceDelta: 650000, note: "قیمت افزوده و مدت گارانتی آزمایشی است" },
  ];
  product.defaultWarrantyId ??= product.warranties[0]?.id;
  product.reviews ??= [{
    id: `demo-review-${product.id}`, author: "کاربر آزمایشی PC FASTER", date: "۱۴۰۵/۰۹/۲۰", rating: 5,
    title: "نمونه دیدگاه برای بررسی ظاهر صفحه", body: `این متن ساختگی است و فقط برای تست نمایش نظرات، امتیازدهی و چیدمان صفحه محصول «${product.name}» استفاده می‌شود. این دیدگاه تجربه خرید واقعی نیست.`, verified: false, demo: true,
  }];
  product.questions ??= [{
    id: `demo-question-${product.id}`, question: `برای انتخاب و سازگاری ${product.name} به چه نکته‌ای توجه کنم؟`,
    answer: "این پاسخ نمونه رابط کاربری است. پیش از خرید واقعی، سازگاری و شرایط دقیق باید بر اساس مدل و مشخصات رسمی سازنده بررسی شود.", demo: true,
  }];
}


/** Resolve a ProductQuery (used by homepage sections). A backend would translate this to a SQL filter. */
export function queryProducts(q: ProductQuery = {}, all: Product[] = products): Product[] {
  let list = all;
  if (q.ids) list = q.ids.map((id) => all.find((p) => p.id === id)).filter(Boolean) as Product[];
  if (q.tag) list = list.filter((p) => p.tags.includes(q.tag!));
  if (q.category) {
    const cats = Array.isArray(q.category) ? q.category : [q.category];
    list = list.filter((p) => cats.includes(p.category));
  }
  return q.limit ? list.slice(0, q.limit) : list;
}
