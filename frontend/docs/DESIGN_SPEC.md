# Design spec (condensed) — PC FASTER, PCMOD-inspired

Source limits: pcmod.ir could not be opened visually (see PROJECT_STATE.md). Spec is based on its textual structure + common PCMOD-style store composition. Verify visually.

**Header** — slim top bar (announcement, phone, hours) · main bar: logo (right, RTL), wide search (live suggestions), account / compare / wishlist / cart (left) · nav bar: ready systems, hardware (mega), accessories, gallery, services, magazine, about. Mega menu: 3–4 link columns + promo image. Mobile: hamburger drawer (accordion), logo, search toggle, cart, horizontal quick-category chips.

**Rhythm** — alternating section backgrounds: dark hero → light "paper" categories → dark services → surface/dark promos → light product carousels → dark editorial galleries → light monitors → surface trust → light accessories → dark footer. Purple is the brand/search/active-navigation color; coral red is reserved for purchase-intent CTAs, while discount and warning states retain their own semantic treatment. Glow kept subtle.

**Components** — product card: 1:1 image, brand + model row, 2-line name, availability dot, struck old price + final price, wishlist/compare icon buttons over image, cart button. Carousels: scroll-snap, swipe on mobile, arrow buttons on desktop. Cards 186–236px wide.

**Imagery** — fixed aspect ratios (1:1 cards, 4:3 promos, 16:9 category heroes, mosaic gallery with tall/wide tiles), `object-cover`.

**3D** — Three.js only in hero slide 1 (glass-panel PC, spinning ARGB fans) and the GPU showcase (drag to rotate). Everything else is regular DOM for speed.

**Data-driven** — see PROJECT_STATE.md architecture; every title/text/image/order/visibility lives in `src/data`.


## Theme, RTL and reference-led design rules
- Provide a site-wide dark/light switch in desktop and mobile headers. Persist the selection and default to dark. Light mode must preserve component hierarchy: page canvas is light gray, content cards remain white, secondary panels remain subtly tinted, borders remain visible, and image/hero regions retain deliberate contrast. Never invert every surface into one flat white background.
- All Persian account and checkout forms are RTL. On desktop authentication layouts, the form belongs on the right and the brand/editorial panel on the left. Inputs, labels, validation, password controls and action order must respect RTL.
- The Services destination is one Persian landing page (`/services`) with distinct, useful sections and relevant photography; navigation label is «خدمات». Avoid splitting each service into a separate top-level destination.
- Human, reference-led design is mandatory. Before creating or revising a page, inspect a real, relevant production website (PCMod is a reference for hardware retail, product taxonomy and service presentation). Adapt proven information architecture and interaction patterns; do not copy proprietary branding/assets/content. Avoid generic AI-looking layouts, repetitive gradient cards, decorative icon grids, fake statistics, vague marketing copy and unnecessary sections. Use authentic product/service photography, realistic spacing, purposeful typography and consistent interaction details across dark and light modes.


## Reference-led storefront refinement (Phase 4)
- The desktop header uses a distinctive charcoal two-tier composition with a wide search field, compact utility actions and a violet brand accent, while preserving the existing navigation and store actions.
- Homepage categories use a six-card visual grid with floating product imagery on dark graphite surfaces, based on the supplied reference.
- Product details use a right-to-left three-column layout: gallery on the right, product information in the center, and a sticky purchase/seller panel on the left. Existing routes, product data, cart, quantity, wishlist, comparison and information tabs remain connected.
- Preserve the existing application architecture and data-provider boundary; future visual refinements must not replace working flows with static mockups.

## Catalog and product detail reference-led redesign
- Product listing uses a right-side filter rail in RTL, compact sorting controls, count, and a dense responsive catalog grid with large product imagery and clear price/discount/availability hierarchy.
- Listing filters remain functional: category, brand, max price, technical attributes, stock-only, and discount-only. Sorting remains client-side and maps cleanly to future API query parameters.
- Product detail uses a three-column RTL composition: gallery on the right, product identity/features in the center, and seller/price/purchase panel on the left. The purchase panel is sticky on desktop.
- Preserve gallery selection/zoom, quantity control, cart, wishlist, compare, tabs, and related products.
- Do not invent ratings, review counts, seller counts, installment terms, or delivery promises when the catalog data does not provide them.
- Maintain both global themes and use real catalog data; avoid copying Digikala branding or presenting the reference as an exact clone.

## Phase 6 — product detail and brand palette
- Product details follow a reference-led retail hierarchy: breadcrumb, product identity, gallery with selectable thumbnails and zoom, concise feature summary, seller/purchase panel, assurance strip, long-form description/specification/review/Q&A tabs, and related products.
- The purchase box shows unit price, bounded quantity, quantity-aware total, and adds the chosen quantity to the existing cart store.
- Do not display fabricated ratings, reviews, Q&A, price alerts, color/SKU variants, stock counts, or seller offers. Color selection requires real variant/SKU records and cart-line support before it can be enabled.
- Use PC FASTER violet for brand, search and navigation accents. Use coral red for purchase-intent actions (add to cart, continue order and checkout); do not recolor unrelated navigation or editorial elements. Keep the existing charcoal header and deliberately dark editorial panels intact in light mode.
- In light mode, category artwork shadows are softened; product panels use separate white and pale-violet surfaces with semantic text/border tokens. Never force hard-coded black text onto dark surfaces or invert intentional dark panels globally.
- Digikala FS-AL is an information-architecture reference only. Do not copy its live price, seller, availability, ratings, warranty, or product images into the PC FASTER catalog without verification and usage permission.


## Demo catalog and product variants

The demo catalog may include multi-image galleries, color/model variants, per-variant SKU and stock, selectable warranty tiers, variant/warranty price deltas, and clearly marked sample reviews/questions. Cart line identity must preserve product + variant + warranty so cart and checkout totals remain consistent. Never present generated reviews as verified customer feedback. Product prices, inventory, and warranty offers in the seed catalog are placeholders until connected to the merchant's live catalog/ERP.

Product images must be licensed or supplied by the merchant/manufacturer with permission. A source link or public availability does not grant republication rights. Local category imagery used as gallery placeholders must be disclosed as illustrative and must not be represented as exact SKU photography.

## Theme isolation, image integrity, and maintainability

- The light theme changes general page surfaces and form controls, not every branded section indiscriminately.
- Homepage sections `services`, `workstation`, `gaming`, `custom-builds`, and `modding` use the scoped `preserve-dark-theme` token boundary. Their dark backgrounds and light typography remain stable in both global themes.
- The authentication artwork panel uses `auth-art-panel`; it remains dark with light, high-contrast copy while the form panel follows the selected theme.
- Product and editorial artwork must remain visually unmodified across themes. Do not apply global image filters, blend modes, or theme-driven white overlays. Place decorative effects on the frame or surrounding container, not over the source image.
- Keep theme tokens centralized in `src/index.css`. Use scoped component classes for legitimate exceptions; avoid broad selectors that recolor unrelated descendants.
- Keep components focused and presentational where possible; keep domain data and cart state in their existing data/store layers. Avoid redundant render calculations, unnecessary effects, uncleaned listeners, duplicate asset requests, and unjustified dependencies.
- Use descriptive names and comments for non-obvious decisions rather than line-by-line narration. Record architectural decisions and meaningful changes in `PROJECT_STATE.md` and this specification.
- Before release, run lint, typecheck, production build, and manual RTL/responsive checks. Verify light and dark themes on the homepage, authentication, catalog, product detail, and cart. Record what was actually tested; never report an unrun check as passed.


## Release 9 — Dark storefront, light checkout

- The public storefront is dark-only. The theme toggle is removed from desktop and mobile navigation, and the document root is initialized to `data-theme="dark"`. Any legacy `pcfaster-theme` local-storage value is cleared to prevent stale light-mode state.
- Home, catalog/search, product detail, and informational pages retain the dark PC FASTER palette.
- Cart (`/cart`) and checkout (`/checkout`) intentionally use a light purchase canvas: near-white page background, white panels, dark readable text, subtle borders, and white form controls. All light styles are scoped under `.cart-page` so they cannot leak into the rest of the storefront.
- Header surfaces move from near-black to a slightly lifted charcoal with a violet undertone. Preserve legible contrast and existing layout geometry.
- Catalog cards must use semantic theme tokens (`bg-surface`, `text-text`, `text-muted`, `border-line`) rather than dark fixed text colors on dark surfaces.

### Maintainability and performance
- Scope route-specific styles to a route root class; do not introduce global selectors for page-only behavior.
- Prefer design tokens for shared colors. Hard-coded colors require a documented semantic or asset-specific reason.
- Comments should explain non-obvious technical decisions and constraints, not narrate obvious markup.
- Avoid repeated render-time work, unnecessary effects, and unstable dependencies. Memoize expensive derived collections only when profiling or data size justifies it; lazy-load below-the-fold imagery.
- Validate home, catalog, product detail, cart, and checkout at mobile and desktop widths. Cart/checkout and the scoped commerce discovery/detail routes may use light surfaces; the homepage and global site chrome remain dark.

## Commerce light canvas (December 2026)
- Product listing routes (`/shop`, `/products`, `/category/*`) and product detail routes (`/product/*`) opt into `.commerce-light-page` for a white/soft-gray shopping canvas.
- Gaming PC and workstation editorial routes use the same light canvas from the page hero through the product grid; the global site header remains dark.
- Do not set light colors on `:root` or `body`; all overrides are scoped to the commerce page root so the homepage, header, footer, and editorial brand sections retain the dark PC FASTER identity.
- The cart icon in desktop and mobile headers uses coral red `#EF4056` with a subtle tinted button surface.
- New purchasable catalog/detail pages must opt into `.commerce-light-page`; informational and homepage sections must not.


## اصلاح رنگ دکمه سبد خرید هدر — تصحیح درخواست
- منظور از قرمز، پس‌زمینه خود دکمه/کادر آیکون سبد خرید است؛ نه قرمز کردن خطوط آیکون به‌تنهایی.
- دکمه سبد خرید در هدر دسکتاپ و موبایل پس‌زمینه قرمز مرجانی `#EF4056` و آیکون سفید دارد؛ حالت hover به قرمز تیره‌تر `#D9364C` تغییر می‌کند.
- این اصلاح فقط روی دکمه سبد خرید هدر اعمال می‌شود و رنگ دکمه‌های خرید داخل صفحه محصول یا سبد خرید را تغییر نمی‌دهد.

## خرید و کشف محصول — رنگ و تعامل
- قرمز مرجانی `#EF4056` فقط برای اقدام‌های با قصد خرید استفاده شود: افزودن به سبد، ادامه سفارش، ثبت سفارش و خرید سریع. Hover: `#D9364B`. از قرمز برای همه لینک‌ها، ناوبری یا عناصر تزئینی استفاده نشود.
- بنر بالای صفحات گیمینگ و ورک‌استیشن تیره و دارای کنتراست بالا باقی بماند؛ زمینه فهرست محصولات پس از بنر سفید است.
- همه صفحات مشاهده محصولات باید الگوی مشترک کشف محصول داشته باشند: breadcrumb، عنوان و تعداد نتایج، مرتب‌سازی، فیلترهای قابل جمع‌شدن، وضعیت فیلتر فعال، حذف همه فیلترها، شبکه محصولات و حالت خالی.
- گزینه‌های فیلتر فنی باید از مشخصات همان دسته استخراج شوند. از تحمیل فیلترهای کیس به موس، کیبورد، مانیتور، قطعات یا سیستم آماده خودداری شود. برند، قیمت، موجودی و تخفیف فیلترهای عمومی‌اند.
- در موبایل فیلترها به‌صورت پنل کشویی با دکمه اعمال/نمایش تعداد نتیجه ارائه شوند؛ در دسکتاپ پنل کناری در دسترس باشد.
- از نظر روان‌شناسی خرید، CTA اصلی باید واضح و قابل تشخیص باشد، اما از قرمز برای هشدارهای غیرمرتبط یا تمام اجزای صفحه استفاده نشود؛ موجودی و وضعیت ارسال رنگ معنایی مستقل داشته باشند.

## Store filters, product comparison and standalone admin design (2026-12-14)
- Catalog canvas: `#F4F5F8`, white product/filter surfaces, near-black product/category text (`#171717`), quiet gray borders. Persian UI uses Vazirmatn and RTL.
- Brand navigation/identity stays violet; purchase-intent CTA stays coral `#EF4056`; filter interaction uses blue `#2877D5` for checkbox, range handles and focus states.
- Brand facet: searchable input with clear affordance, scrollable brand list, right-aligned bold brand label, secondary Latin name, custom square checkbox.
- Price facet: minimum and maximum numeric fields plus a dual-ended range slider. Both bounds must be applied to the product query.
- Filter chips and checkboxes must be accessible, keyboard focusable, and have visible selected states. Mobile catalog uses a filter drawer.
- Product badges such as «پیشنهاد ویژه» must remain outside the product image viewport; avoid overlays that obscure product photography.
- Product/category names on commerce-light pages are black. Do not force black text on intentionally dark product cards or editorial panels.
- Every curated list of purchasable products (gaming PCs, workstations, special editions) should use `FilterableProductGrid` or an equivalent shared filter component. Category catalogs use `ShopPage` with dynamic facets derived from real product specs.
- Comparison view should present product image/name/brand per column, sticky feature labels and the union of actual product specification labels; do not fabricate values.
- Admin UI is a separate protected application/route, not a banner-edit affordance in the public header or credentials displayed on login. Future banner management belongs to the admin content module.
- Admin security must be enforced server-side with role-based permissions; frontend role checks are only presentation logic.


## اصلاح دامنه طراحی — بازگشت از تغییر سراسری (۱۴۰۵/۰۹/۲۳)
- تم اصلی سایت به نسخه قبل از بازطراحی اشتباه بازگردانده شد: هدر و صفحات هویتی/خانه با هویت زغالی و بنفش PC FASTER باقی می‌مانند؛ بوم روشن فقط در صفحات فروشگاهی/محصول/حساب/سبد که قبلاً scoped بوده‌اند استفاده می‌شود. هیچ تغییر سراسری به پالت، پس‌زمینه یا سکشن‌های برند اعمال نشود.
- تغییرات مجاز این مرحله محدود به فیلترهای فهرست کالا، کارت محصول در صفحات فروش، تفکیک ورودی مگامنو دسته‌بندی از لینک‌های معمول هدر، دسترسی واضح‌تر به پنل مشتری و انتخاب آدرس در بالای محتوای پنل است.
- کارت‌های کاتالوگ به کارت‌های مستقل سفید با فاصله، گوشه گرد و سایه محدود تبدیل شدند؛ دکمه‌های «مشاهده» و «افزودن به سبد» حفظ شدند. برچسب پیشنهاد ویژه بیرون از تصویر می‌ماند.
- فیلتر صفحات فروش curated نیز به برند جستجوپذیر، محدوده قیمت دوطرفه، موجودی، تخفیف، مرتب‌سازی و ویژگی‌های فنی استخراج‌شده از داده محصول ارتقا یافت.
- بنر تبلیغاتی و نوار اطلاعیه از تنظیمات داده‌ای سایت خوانده می‌شوند؛ `promoBanner.enabled`, `title`, `description`, `image`, `href`, `actionLabel` و `announcement` برای مدیریت کامل در پنل مستقل آینده در نظر گرفته شده‌اند. هیچ کنترل تغییر بنر در پنل مشتری یا هدر عمومی وجود ندارد.
- صفحه حساب از نسخه قبلی حفظ شده و فقط انتخاب آدرس در بالای محتوای حساب با مودال انتخاب/ثبت آدرس اضافه شده است؛ رنگ تأکیدی از توکن بنفش فعلی سایت استفاده می‌کند و تم عمومی را تغییر نمی‌دهد.
- این نسخه باید از نظر build، TypeScript و تست دستی صفحات فروش/حساب در دسکتاپ و موبایل بررسی شود؛ نتیجه فقط پس از اجرای واقعی ثبت می‌شود.


## Scope correction — preserve the established PC FASTER theme
- The established global storefront theme remains charcoal/graphite with violet brand accents. Do not globally switch the site to a light or teal palette. Light backgrounds are allowed only in the already-scoped commerce, account and checkout routes.
- Lion Computer is a reference for filter architecture, product-card spacing and navigation grouping only; it is not a source for replacing PC FASTER global colors or brand identity.
- The catalog filter panel uses a searchable scrollable brand facet, square custom checkboxes, min/max price fields and a dual-ended range control. Curated product lists must expose the same relevant facets.
- Header navigation separates the category mega-menu entry from regular links. The announcement and promotional banner remain data-driven and admin-editable in the future; no editing controls belong in the customer account.
- Customer account includes a clearly labeled header entry and a shipping-address selector at the top-right of the account workspace in RTL layout.
