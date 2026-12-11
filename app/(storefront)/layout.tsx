import { Header } from "@/components/layout/storefront/Header";
import { Footer } from "@/components/layout/storefront/Footer";
import { SearchOverlay } from "@/components/layout/storefront/SearchOverlay";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { QuickView } from "@/components/products/QuickView";

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <SearchOverlay />
      <CartDrawer />
      <QuickView />
    </>
  );
}
