import { ProductList } from "@/components/ProductList";
import { Cart } from "@/components/Cart";

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-50 dark:bg-gray-900">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Zustand Store</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ProductList />
        <Cart />
      </div>
    </main>
  );
}
