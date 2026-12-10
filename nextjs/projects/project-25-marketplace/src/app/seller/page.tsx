import Link from "next/link";
import { products } from "@/lib/marketplace";
import { SellerDashboard } from "./dashboard";

export const dynamic = "force-dynamic";

export default function SellerPage() {
  const myProducts = products.filter((p) => p.seller === "TechShop");
  return (
    <main className="container">
      <Link href="/" className="back">→ فروشگاه</Link>
      <h1>🏪 داشبورد فروشنده</h1>
      <SellerDashboard products={myProducts} allProducts={products} />
    </main>
  );
}
