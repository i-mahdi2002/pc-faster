/**
 * Shared data contracts.
 * These shapes are what the future PHP backend (JSON API) must return.
 * UI components never import mock data directly — they receive these via props / the data provider.
 */
export type ID = string;
export interface Cta { label: string; href: string }

export interface ThemeColors {
  bg: string; bg2: string; surface: string; accent: string; accent2: string;
  highlight: string; text: string; muted: string; line: string;
}

export interface SiteSettings {
  name: string; domain: string; tagline: string;
  logo: string;              // asset key or absolute URL
  favicon?: string;
  announcement: string;
  /** Top promotional banner; managed later from the standalone admin panel. */
  promoBanner?: { enabled: boolean; title: string; description: string; image?: string; href?: string; actionLabel?: string };
  contact: { phones: string[]; whatsapp: string; email: string; address: string; hours: string };
  social: { id: string; label: string; href: string; icon: string }[];
  theme: ThemeColors;
  currency: string;
}

export interface NavLink { label: string; href: string; badge?: string }
export interface MegaColumn { title: string; href?: string; links: NavLink[] }
export interface NavItem {
  id: ID; label: string; href: string; badge?: string;
  columns?: MegaColumn[];                                       // mega menu
  children?: NavLink[];                                         // simple dropdown
  promo?: { title: string; subtitle: string; image: string; href: string }; // mega menu side banner
}

export interface Category {
  id: ID; slug: string; title: string; subtitle?: string; image: string; icon?: string; parentId?: ID; href?: string;
}

export type Availability = "in-stock" | "low-stock" | "out-of-stock" | "preorder";
export interface ProductVariant {
  id: string; label: string; kind: "color" | "edition"; color?: string;
  priceDelta: number; availability: Availability; sku?: string;
}
export interface ProductReview { id: string; author: string; date: string; rating: number; title: string; body: string; verified: boolean; demo?: boolean }
export interface ProductQuestion { id: string; question: string; answer: string; demo?: boolean }
export interface ProductWarranty { id: string; label: string; months: number; priceDelta: number; note?: string }

export interface Product {
  id: ID; slug: string; name: string; brand: string; model: string;
  category: ID;                      // Category.id
  image: string; gallery?: string[];
  price: number;                     // base price (Toman)
  discountPercent?: number;          // 0-100
  availability: Availability;
  tags: ("new" | "featured" | "promo" | "bestseller" | "custom")[];
  specs: { label: string; value: string }[];
  summary?: string;
  edition?: string;                  // special editions / custom builds
  variants?: ProductVariant[];
  warranties?: ProductWarranty[];
  defaultWarrantyId?: string;
  reviews?: ProductReview[];
  questions?: ProductQuestion[];
  contentMode?: "demo" | "verified";
  sourceUrls?: string[];
}

export interface Service { id: ID; title: string; description: string; image: string; icon: string; href: string }
export interface GalleryItem { id: ID; title: string; subtitle: string; image: string; size: "normal" | "wide" | "tall"; href: string }

export type SectionBackground = "dark" | "darker" | "surface" | "paper" | "gradient";
export type SectionType =
  | "hero" | "categoryShowcase" | "servicesShowcase" | "promoFeature" | "productCarousel"
  | "customBuilds" | "hardware3d" | "moddingGallery" | "monitorShowcase" | "trust" | "accessories";

export interface ProductQuery { ids?: ID[]; tag?: Product["tags"][number]; category?: ID | ID[]; limit?: number }

export interface HomepageSection {
  id: ID; type: SectionType;
  title?: string; subtitle?: string;
  visible: boolean; order: number;
  background: SectionBackground;
  image?: string; cta?: Cta;
  productQuery?: ProductQuery;
  content?: Record<string, any>;     // type-specific payload (slides, tiles, bullets...)
}

export interface FooterData {
  about: string;
  columns: { title: string; links: NavLink[] }[];
  badges: { label: string }[];
  legal: string[];
  copyright: string;
}
