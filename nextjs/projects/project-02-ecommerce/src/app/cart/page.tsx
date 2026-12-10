"use client";

import { useCart } from "@/lib/cart";
import CheckoutForm from "./checkout-form";

export default function CartPage() {
  const { items, remove, total } = useCart();

  if (items.length === 0) {
    return <main className="container"><h1>سبد خرید</h1><p>سبد خرید شما خالی است.</p></main>;
  }

  return (
    <main className="container" style={{ maxWidth: "700px" }}>
      <h1>سبد خرید</h1>
      <ul style={{ listStyle: "none", margin: "1rem 0" }}>
        {items.map((i) => (
          <li key={i.id} className="card" style={{ display: "flex", justifyContent: "space-between", marginBottom: ".6rem" }}>
            <span>{i.name} × {i.qty}</span>
            <span>
              {(i.price * i.qty).toLocaleString()} تومان
              <button className="btn" style={{ marginRight: ".8rem", padding: ".3rem .7rem" }} onClick={() => remove(i.id)}>حذف</button>
            </span>
          </li>
        ))}
      </ul>
      <p style={{ fontWeight: 700, fontSize: "1.2rem" }}>مجموع: {total().toLocaleString()} تومان</p>
      <CheckoutForm />
    </main>
  );
}
