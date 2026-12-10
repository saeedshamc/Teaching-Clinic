"use client";

import { useCart } from "@/store/cart";

export function Cart() {
  const items = useCart((s) => s.items);
  const removeItem = useCart((s) => s.removeItem);
  const clear = useCart((s) => s.clear);
  const total = useCart((s) => s.total)();

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Cart ({items.length})</h2>
        <button onClick={clear} className="text-sm text-red-500">Clear</button>
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between items-center">
            <span>{item.name} × {item.qty}</span>
            <span>{item.price * item.qty}</span>
            <button onClick={() => removeItem(item.id)} className="text-red-500">×</button>
          </li>
        ))}
      </ul>
      <div className="mt-4 pt-4 border-t font-bold">Total: {total}</div>
    </div>
  );
}
