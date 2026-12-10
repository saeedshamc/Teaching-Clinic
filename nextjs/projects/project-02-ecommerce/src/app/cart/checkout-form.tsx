"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { createOrder } from "../actions";
import type { Order } from "@/lib/products";

export default function CheckoutForm() {
  const { items, total, clear } = useCart();
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const formData = new FormData(form);

    const order = {
      items,
      address: formData.get("address") as string,
      phone: formData.get("phone") as string,
    };
    formData.set("order", JSON.stringify(order));

    startTransition(async () => {
      const result = await createOrder(formData);
      if (result?.error) {
        setError(result.error);
      } else if (result?.success && result.order) {
        // ذخیره در localStorage برای تاریخچه
        const KEY = "orders-v1";
        const existing = JSON.parse(localStorage.getItem(KEY) ?? "[]");
        existing.push(result.order);
        localStorage.setItem(KEY, JSON.stringify(existing));
        clear();
        router.push(`/order/${result.order.id}`);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "1.5rem" }}>
      <h2>تکمیل خرید</h2>
      <input name="address" placeholder="آدرس کامل (حداقل ۱۰ کاراکتر)" required minLength={10} />
      <input name="phone" placeholder="شماره موبایل (09xxxxxxxxx)" required pattern="09\d{9}" />
      {error && <p style={{ color: "#dc2626", marginBottom: ".8rem" }}>{error}</p>}
      <button className="btn" disabled={pending}>
        {pending ? "در حال ثبت..." : `پرداخت ${total().toLocaleString()} تومان`}
      </button>
    </form>
  );
}
