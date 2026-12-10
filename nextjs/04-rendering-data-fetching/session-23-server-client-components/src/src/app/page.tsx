import { getProducts } from "@/lib/products";
import { AddToCartButton } from "@/components/AddToCartButton";

// Server Component — fetch مستقیم از "DB"
export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main>
      <h1>Products</h1>
      <div style={{ display: "grid", gap: "1rem" }}>
        {products.map(p => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: "1rem" }}>
            <h3>{p.name}</h3>
            <p>${p.price}</p>
            {/* Client Component به‌عنوان child */}
            <AddToCartButton productId={p.id} productName={p.name} />
          </div>
        ))}
      </div>
    </main>
  );
}
