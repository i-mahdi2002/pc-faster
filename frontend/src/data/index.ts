/**
 * Central data provider — the ONLY module UI code should import data from.
 * Today: synchronous mock data. Later: swap implementations for `fetch('/api/...')` calls to the PHP backend
 * (keep the function names/return shapes; make them async + wrap in a React data hook/provider if needed).
 */
import { siteSettings } from "./site-settings";
import { navigation, mobileQuickNav } from "./navigation";
import { categories, categoryGroups } from "./categories";
import { products, queryProducts } from "./products";
import { services } from "./services";
import { gallery } from "./gallery";
import { footer } from "./footer";
import { homepageSections } from "./homepage-sections";
import type { Category, ProductQuery, Product } from "./types";

export * from "./types";

export const dataProvider = {
  getSiteSettings: () => siteSettings,
  getNavigation: () => navigation,
  getMobileQuickNav: () => mobileQuickNav,
  getFooter: () => footer,
  getCategories: () => categories,
  getCategory: (id: string): Category | undefined => categories.find((c) => c.id === id),
  getCategoryGroups: () => categoryGroups,
  getHomepageSections: () => [...homepageSections].filter((s) => s.visible).sort((a, b) => a.order - b.order),
  getProducts: (q?: ProductQuery) => queryProducts(q, products),
  getAllProducts: () => products,
  getProduct: (idOrSlug: string): Product | undefined => products.find((p) => p.id === idOrSlug || p.slug === idOrSlug),
  getRelated: (p: Product, limit = 8) => products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, limit),
  searchProducts: (term: string, limit = 6) => {
    const t = term.trim().toLowerCase();
    if (!t) return [];
    return products.filter((p) => `${p.name} ${p.brand} ${p.model}`.toLowerCase().includes(t)).slice(0, limit);
  },
  getServices: (ids?: string[]) => (ids ? ids.map((i) => services.find((s) => s.id === i)).filter(Boolean) : services) as typeof services,
  getGallery: (ids?: string[]) => (ids ? ids.map((i) => gallery.find((g) => g.id === i)).filter(Boolean) : gallery) as typeof gallery,
};
export type DataProvider = typeof dataProvider;
