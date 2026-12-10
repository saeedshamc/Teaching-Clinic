"use client";

import { useCart } from "@/store/cart";

const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 75 },
];

export function ProductList() {
  const addItem = useCart((s) => s.addItem);
  return (
    <div className="grid gap-4">
      {products.map((p) => (
        <div key={p.id} className="p-4 border rounded-lg flex justify-between items-center">
          <div>
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-gray-500">${p.price}</p>
          </div>
          <button
            onClick={() => addItem(p)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
}
