"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function AddToCart({ product }: { product: { id: number; name: string; price: number; stock: number } }) {
  const add = useCart((s) => s.add);
  const count = useCart((s) => s.count());

  return (
    <>
      <button className="btn" onClick={() => add(product)} disabled={product.stock === 0}>
        {product.stock === 0 ? "ناموجود" : "افزودن به سبد"}
      </button>
      {count > 0 && (
        <Link href="/cart" className="cart-bar">
          🛒 سبد خرید ({count})
        </Link>
      )}
    </>
  );
}
