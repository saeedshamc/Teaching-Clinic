import { getProduct, getProducts, getRelatedProducts } from "@/lib/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import AddToCart from "../../add-to-cart";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(Number(id));
  return { title: product?.name ?? "محصول" };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(Number(id));
  if (!product) notFound();

  const related = await getRelatedProducts(product);

  return (
    <main className="container" style={{ maxWidth: "700px" }}>
      <p><Link href="/">← بازگشت به فروشگاه</Link></p>
      <h1 style={{ margin: "1rem 0 .3rem" }}>{product.name}</h1>
      <p style={{ color: "#64748b" }}>{product.category}</p>
      <p className="rating" style={{ fontSize: "1rem" }}>{"★".repeat(Math.round(product.rating))} {product.rating}</p>
      <p style={{ fontSize: "1.8rem", fontWeight: 700, color: "#059669", margin: "1rem 0" }}>
        {product.price.toLocaleString()} تومان
      </p>
      <p style={{ lineHeight: 1.9 }}>{product.description}</p>
      <p style={{ color: product.stock > 0 ? "#059669" : "#dc2626", margin: "0.8rem 0" }}>
        {product.stock > 0 ? `موجود: ${product.stock} عدد` : "ناموجود"}
      </p>
      <div style={{ marginTop: "1.5rem" }}>
        <AddToCart product={product} />
      </div>

      {related.length > 0 && (
        <div style={{ marginTop: "3rem" }}>
          <h2 style={{ marginBottom: "1rem" }}>محصولات مرتبط</h2>
          <div className="grid">
            {related.map((r) => (
              <div key={r.id} className="card">
                <h3><Link href={`/product/${r.id}`}>{r.name}</Link></h3>
                <p className="price">{r.price.toLocaleString()} تومان</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
