"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Order } from "@/lib/products";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      setOrders(JSON.parse(localStorage.getItem("orders-v1") ?? "[]"));
    } catch {}
    setLoaded(true);
  }, []);

  if (!loaded) return null;

  return (
    <main className="container" style={{ maxWidth: "700px" }}>
      <h1>سفارش‌های من</h1>
      {orders.length === 0 ? (
        <p style={{ color: "#64748b" }}>هنوز سفارشی ثبت نکرده‌اید.</p>
      ) : (
        orders.map((o) => (
          <div key={o.id} className="card" style={{ marginBottom: ".8rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>سفارش #{o.id}</strong>
              <span style={{ color: "#059669", fontWeight: 700 }}>{o.total.toLocaleString()} تومان</span>
            </div>
            <p style={{ color: "#64748b", fontSize: ".85rem", marginTop: ".3rem" }}>
              {new Date(o.createdAt).toLocaleDateString("fa-IR")} • {o.items.length} کالا
            </p>
            <Link href={`/order/${o.id}`} style={{ fontSize: ".85rem" }}>مشاهده جزئیات ←</Link>
          </div>
        ))
      )}
    </main>
  );
}
