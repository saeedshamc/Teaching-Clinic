"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { products } from "@/lib/marketplace";

const CART_KEY = "marketplace-cart";

export default function Cart() {
  const [cart, setCart] = useState<{ productId: number; qty: number }[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem(CART_KEY) ?? "[]")); } catch {}
    setLoaded(true);
  }, []);

  if (!loaded) return <main className="container"><p>در حال بارگذاری...</p></main>;

  const items = cart.map((i) => ({ ...i, product: products.find((p) => p.id === i.productId)! })).filter((i) => i.product);
  const total = items.reduce((s, i) => s + i.product.price * i.qty, 0);

  function updateQty(productId: number, qty: number) {
    const next = qty <= 0 ? cart.filter((i) => i.productId !== productId) : cart.map((i) => i.productId === productId ? { ...i, qty } : i);
    setCart(next);
    localStorage.setItem(CART_KEY, JSON.stringify(next));
  }

  return (
    <main className="container">
      <Link href="/" className="back">→ فروشگاه</Link>
      <h1>🛒 سبد خرید</h1>
      {items.length === 0 ? (
        <p className="empty">سبد خرید خالی است.</p>
      ) : (
        <>
          <div className="cart-items">
            {items.map((i) => (
              <div key={i.productId} className="cart-item">
                <img src={i.product.images[0]} alt={i.product.title} />
                <div className="item-info">
                  <Link href={`/product/${i.productId}`}><strong>{i.product.title}</strong></Link>
                  <span>{i.product.price.toLocaleString()} تومان</span>
                </div>
                <div className="qty">
                  <button onClick={() => updateQty(i.productId, i.qty - 1)}>−</button>
                  <span>{i.qty}</span>
                  <button onClick={() => updateQty(i.productId, i.qty + 1)}>+</button>
                </div>
                <div className="item-total">{(i.product.price * i.qty).toLocaleString()}</div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <div className="total-row"><span>جمع کل:</span><strong>{total.toLocaleString()} تومان</strong></div>
            <button className="checkout" onClick={() => {
              const orders = JSON.parse(localStorage.getItem("marketplace-orders") ?? "[]");
              orders.push({ id: Date.now(), items: cart, total, status: "pending", date: new Date().toISOString() });
              localStorage.setItem("marketplace-orders", JSON.stringify(orders));
              localStorage.setItem(CART_KEY, "[]");
              setCart([]);
              window.location.href = "/orders";
            }}>تکمیل خرید</button>
          </div>
        </>
      )}
    </main>
  );
}
