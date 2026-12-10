const products = [
  { id: 1, name: "Laptop", price: 1200, image: "/laptop.jpg" },
  { id: 2, name: "Phone", price: 800, image: "/phone.jpg" },
  { id: 3, name: "Headphones", price: 150, image: "/headphones.jpg" },
];

export default async function ProductsPage() {
  // در اپ واقعی از DB fetch می‌شود
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="border rounded-lg p-4">
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="text-gray-600">${p.price}</p>
            <a href={`/product/${p.id}`} className="text-blue-600 text-sm">View →</a>
          </div>
        ))}
      </div>
    </main>
  );
}
