import prisma from "@/lib/prisma";
import { addProduct, deleteProduct } from "./actions";

export default async function Home() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Products</h1>
      <form action={addProduct} className="grid grid-cols-4 gap-2 mb-8 p-4 bg-gray-50 rounded-xl">
        <input name="name" placeholder="Name" className="border rounded px-3 py-2" />
        <input name="price" type="number" placeholder="Price" className="border rounded px-3 py-2" />
        <input name="stock" type="number" placeholder="Stock" className="border rounded px-3 py-2" />
        <button type="submit" className="bg-blue-600 text-white rounded px-4 py-2">Add</button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.id} className="p-4 bg-white rounded-xl border">
            <h3 className="font-bold">{p.name}</h3>
            <p className="text-gray-600">${p.price} — {p.stock} in stock</p>
            <form action={deleteProduct.bind(null, p.id)} className="mt-2">
              <button type="submit" className="text-red-500 text-sm">Delete</button>
            </form>
          </div>
        ))}
      </div>
      {products.length === 0 && <p className="text-gray-500">No products yet.</p>}
    </main>
  );
}
