import { getProduct, getProducts } from "@/lib/products";
import { notFound } from "next/navigation";
import AddToCart from "../../add-to-cart";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: String(p.id) }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(Number(id));
  if (!product) notFound();

  return (
    <main className="container" style={{ maxWidth: "600px" }}>
      <h1>{product.name}</h1>
      <p style={{ color: "#64748b" }}>{product.category}</p>
      <p style={{ fontSize: "1.5rem", fontWeight: 700, color: "#059669", margin: "1rem 0" }}>
        {product.price.toLocaleString()} تومان
      </p>
      <p>{product.description}</p>
      <div style={{ marginTop: "1.5rem" }}>
        <AddToCart product={product} />
      </div>
    </main>
  );
}
