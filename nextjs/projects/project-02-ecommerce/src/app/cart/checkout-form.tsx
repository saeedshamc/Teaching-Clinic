"use client";

import { useCart } from "@/lib/cart";
import { useState } from "react";

export default function CheckoutForm() {
  const { items, total, clear } = useCart();
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.currentTarget);
    formData.set("order", JSON.stringify({ items, address: formData.get("address") }));
    // Server Action را اینجا صدا می‌زنیم — برای سادگی HTTP POST شبیه‌سازی شده
    setTimeout(() => {
      setStatus("done");
      clear();
    }, 800);
  }

  if (items.length === 0) return <p>سبد خرید خالی است.</p>;

  return (
    <form onSubmit={handleSubmit}>
      <h2>تکمیل خرید</h2>
      <p>مجموع: {total().toLocaleString()} تومان</p>
      <textarea name="address" placeholder="آدرس کامل" required rows={3} />
      <button className="btn" disabled={status === "loading"}>
        {status === "loading" ? "در حال ثبت..." : "ثبت سفارش"}
      </button>
      {status === "done" && <p style={{ color: "#059669", marginTop: ".8rem" }}>✅ سفارش با موفقیت ثبت شد!</p>}
    </form>
  );
}
