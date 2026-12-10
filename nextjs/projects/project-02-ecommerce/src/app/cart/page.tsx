"use client";

import { useCart } from "@/lib/cart";
import CheckoutForm from "./checkout-form";

export default function CartPage() {
  const { items, remove, updateQty, total } = useCart();

  if (items.length === 0) {
    return (
      <main className="container">
        <h1>سبد خرید</h1>
        <p style={{ color: "#64748b" }}>سبد خرید شما خالی است.</p>
      </main>
    );
  }

  return (
    <main className="container" style={{ maxWidth: "700px" }}>
      <h1>سبد خرید</h1>
      <ul style={{ listStyle: "none", margin: "1rem 0" }}>
        {items.map((i) => (
          <li key={i.id} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: ".6rem" }}>
            <div>
              <strong>{i.name}</strong>
              <div className="qty" style={{ marginTop: ".4rem" }}>
                <button onClick={() => updateQty(i.id, i.qty - 1)}>−</button>
                <span>{i.qty}</span>
                <button onClick={() => updateQty(i.id, i.qty + 1)}>+</button>
              </div>
            </div>
            <div style={{ textAlign: "left" }}>
              <div>{(i.price * i.qty).toLocaleString()} تومان</div>
              <button className="btn" style={{ marginTop: ".4rem", padding: ".3rem .7rem", background: "#fee2e2", color: "#991b1b" }} onClick={() => remove(i.id)}>حذف</button>
            </div>
          </li>
        ))}
      </ul>
      <p style={{ fontWeight: 700, fontSize: "1.2rem" }}>مجموع: {total().toLocaleString()} تومان</p>
      <CheckoutForm />
    </main>
  );
}
