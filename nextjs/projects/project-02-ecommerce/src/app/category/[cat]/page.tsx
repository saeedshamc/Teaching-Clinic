import { getProductsByCategory } from "@/lib/products";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const { getCategories } = await import("@/lib/products");
  const cats = await getCategories();
  return cats.map((cat) => ({ cat }));
}

export default async function CategoryPage({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  const category = decodeURIComponent(cat);
  const products = await getProductsByCategory(category);
  if (products.length === 0) notFound();

  return (
    <main className="container">
      <div className="nav"><h1>{category}</h1><Link href="/">← همه محصولات</Link></div>
      <div className="grid" style={{ marginTop: "1.5rem" }}>
        {products.map((p) => (
          <div key={p.id} className="card">
            <h3><Link href={`/product/${p.id}`}>{p.name}</Link></h3>
            <p className="price">{p.price.toLocaleString()} تومان</p>
            <p className="rating">{"★".repeat(Math.round(p.rating))} {p.rating}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
