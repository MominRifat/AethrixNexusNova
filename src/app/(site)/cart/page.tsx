import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { PageHead } from "@/components/store/PageHead";
import { ProductRail } from "@/components/store/ProductRail";
import { getProducts } from "@/lib/store";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default async function CartPage() {
  const products = await getProducts();
  return (
    <>
      <PageHead title="Cart" />
      <CartView products={products} />
      <div className="pb-14">
        <ProductRail title="Featured products" products={products.filter((p) => p.featured)} href="/products" />
      </div>
    </>
  );
}
