export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // در اپ واقعی: const product = await db.product.findUnique({ where: { id: Number(id) } });
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">Product #{id}</h1>
      <p className="text-gray-600 mt-2">Product details page — dynamic route</p>
    </main>
  );
}
