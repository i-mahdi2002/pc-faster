import { useEffect } from "react";
import { dataProvider } from "@/data";
import { RouterProvider, useRoute } from "@/lib/router";
import { StoreProvider } from "@/lib/store";
import { AuthProvider } from "@/lib/auth";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Panels } from "@/components/layout/Panels";
import { HomePage } from "@/pages/HomePage";
import { ShopPage } from "@/pages/ShopPage";
import { ProductPage } from "@/pages/ProductPage";
import { CartPage, CheckoutPage } from "@/pages/CartPage";
import { EditorialPage } from "@/pages/EditorialPage";
import { ContentPage } from "@/pages/ContentPages";
import { AccountPage } from "@/pages/AccountPage";
import { AdminPage } from "@/admin/AdminPage";

/** Set the document title; color mode is managed by ThemeProvider. */
function useTheme() {
  useEffect(() => {
    document.title = `${dataProvider.getSiteSettings().name} | ${dataProvider.getSiteSettings().tagline}`;
  }, []);
}

function Routes() {
  const { path } = useRoute();
  if (path === "/admin" || path.startsWith("/admin/")) return <AdminPage />;
  if (path === "/") return <HomePage />;
  if (path.startsWith("/product/")) return <ProductPage />;
  if (path === "/cart") return <CartPage />;
  if (path === "/account") return <AccountPage />;
  if (path === "/checkout") return <CheckoutPage />;
  if (path === "/products" || path === "/shop" || path.startsWith("/category/")) return <ShopPage />;
  if (["/gaming-pcs", "/workstations"].includes(path)) return <EditorialPage />;
  return <ContentPage />;
}

function RoutesWithShell() {
  const { path } = useRoute();
  if (path === "/admin" || path.startsWith("/admin/")) return <Routes />;
  return <div className="min-h-screen bg-bg font-sans text-text"><Header /><main><Routes /></main><Footer /><Panels /></div>;
}

export default function App() {
  useTheme();
  return (
    <RouterProvider>
      <AuthProvider>
      <StoreProvider>
        <RoutesWithShell />
      </StoreProvider>
      </AuthProvider>
    </RouterProvider>
  );
}
