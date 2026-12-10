import Link from "next/link";
import { getProducts } from "@/lib/products";

export const revalidate = 60; // ISR — هر ۶۰ ثانیه

export default async function Home() {
  const products = await getProducts();
  return (
    <main className="container">
      <div className="nav">
        <h1>فروشگاه</h1>
        <Link href="/cart">سبد خرید</Link>
      </div>
      <div className="grid" style={{ marginTop: "1.5rem" }}>
        {products.map((p) => (
          <div key={p.id} className="card">
            <h3><Link href={`/product/${p.id}`}>{p.name}</Link></h3>
            <p className="price">{p.price.toLocaleString()} تومان</p>
            <p style={{ color: "#64748b", fontSize: ".9rem" }}>{p.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
