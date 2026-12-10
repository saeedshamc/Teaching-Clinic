import Link from "next/link";
import { getProducts, getCategories } from "@/lib/products";

export const revalidate = 60;

export default async function Home() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  return (
    <main className="container">
      <div className="nav">
        <h1>فروشگاه</h1>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <Link href="/orders">سفارش‌های من</Link>
          <Link href="/cart">سبد خرید</Link>
        </div>
      </div>
      <div className="cats">
        <Link href="/" className="cat active">همه</Link>
        {categories.map((c) => (
          <Link key={c} href={`/category/${encodeURIComponent(c)}`} className="cat">{c}</Link>
        ))}
      </div>
      <div className="grid" style={{ marginTop: "1.5rem" }}>
        {products.map((p) => (
          <div key={p.id} className="card">
            <h3><Link href={`/product/${p.id}`}>{p.name}</Link></h3>
            <p className="price">{p.price.toLocaleString()} تومان</p>
            <p style={{ color: "#64748b", fontSize: ".9rem" }}>{p.description}</p>
            <div className="rating">{"★".repeat(Math.round(p.rating))} {p.rating}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
