"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function AddToCart({ product }: { product: { id: number; name: string; price: number } }) {
  const add = useCart((s) => s.add);
  const count = useCart((s) => s.items.length);

  return (
    <>
      <button className="btn" onClick={() => add(product)}>
        افزودن به سبد
      </button>
      {count > 0 && (
        <Link href="/cart" className="cart-bar">
          🛒 سبد خرید ({count})
        </Link>
      )}
    </>
  );
}
