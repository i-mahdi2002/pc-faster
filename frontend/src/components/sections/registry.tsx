import type { ReactElement } from "react";
import { dataProvider, type HomepageSection } from "@/data";
import { HeroSection } from "./HeroSection";
import { CategoryShowcase, ServicesShowcase, PromoFeature } from "./SectionsA";
import { ProductCarouselSection, CustomBuilds, Hardware3D, ModdingGallery, MonitorShowcase, TrustSection, AccessoriesSection } from "./SectionsB";

/**
 * Section registry: homepage-sections data (type) → component.
 * Data resolution (products/services/gallery) happens here so section components stay presentational.
 * New section types = add a component + one line here.
 */
const P = dataProvider;
const renderers: Record<string, (s: HomepageSection) => ReactElement> = {
  hero: (s) => <HeroSection section={s} />,
  categoryShowcase: (s) => <CategoryShowcase section={s} categories={P.getCategories()} />,
  servicesShowcase: (s) => <ServicesShowcase section={s} services={P.getServices(s.content?.serviceIds)} />,
  promoFeature: (s) => <PromoFeature section={s} />,
  productCarousel: (s) => <ProductCarouselSection section={s} products={P.getProducts(s.productQuery)} />,
  customBuilds: (s) => <CustomBuilds section={s} products={P.getProducts(s.productQuery)} />,
  hardware3d: (s) => <Hardware3D section={s} products={P.getProducts(s.content?.productQuery)} />,
  moddingGallery: (s) => <ModdingGallery section={s} items={P.getGallery(s.content?.galleryIds)} />,
  monitorShowcase: (s) => <MonitorShowcase section={s} products={P.getProducts(s.productQuery)} />,
  trust: (s) => <TrustSection section={s} />,
  accessories: (s) => <AccessoriesSection section={s} products={P.getProducts(s.productQuery)} categories={(s.content?.categoryIds ?? []).map((id: string) => P.getCategory(id)).filter(Boolean)} />,
};

export function SectionRenderer({ section }: { section: HomepageSection }) {
  const r = renderers[section.type];
  return r ? r(section) : null;
}
