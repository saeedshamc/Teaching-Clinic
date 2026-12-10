"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { products } from "@/lib/marketplace";
import type { Order } from "@/lib/marketplace";

const ORDERS_KEY = "marketplace-orders";

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try { setOrders(JSON.parse(localStorage.getItem(ORDERS_KEY) ?? "[]")); } catch {}
    setLoaded(true);
  }, []);

  if (!loaded) return <main className="container"><p>در حال بارگذاری...</p></main>;

  const statusLabels: Record<Order["status"], string> = {
    pending: "در انتظار", shipped: "ارسال شد", delivered: "تحویل شد",
  };

  return (
    <main className="container">
      <Link href="/" className="back">→ فروشگاه</Link>
      <h1>📦 سفارش‌های من</h1>
      {orders.length === 0 ? (
        <p className="empty">سفارشی ندارید.</p>
      ) : (
        <div className="orders-list">
          {orders.map((o) => (
            <div key={o.id} className="order-card">
              <div className="order-head">
                <span>سفارش #{String(o.id).slice(-6)}</span>
                <span className={`status ${o.status}`}>{statusLabels[o.status]}</span>
                <span className="date">{new Date(o.date).toLocaleDateString("fa-IR")}</span>
              </div>
              <div className="order-items">
                {o.items.map((i) => {
                  const p = products.find((x) => x.id === i.productId);
                  return p ? <span key={i.productId}>{p.title} × {i.qty}</span> : null;
                })}
              </div>
              <div className="order-total">{o.total.toLocaleString()} تومان</div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
