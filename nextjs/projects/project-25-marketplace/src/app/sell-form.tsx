"use client";

import { useActionState } from "react";
import { createListing } from "./actions";

export default function SellForm() {
  const [state, action, pending] = useActionState(createListing, null);

  return (
    <form action={action} className="sell-form">
      <h2>فروش محصول</h2>
      <input name="title" placeholder="عنوان محصول" required />
      <input name="price" type="number" placeholder="قیمت (تومان)" required />
      <select name="category" required>
        <option value="">دسته‌بندی...</option>
        <option value="موبایل">موبایل</option>
        <option value="لپ‌تاپ">لپ‌تاپ</option>
        <option value="کتاب">کتاب</option>
        <option value="صوتی">صوتی</option>
        <option value="سایر">سایر</option>
      </select>
      <textarea name="description" placeholder="توضیحات..." required rows={3} />
      <button className="btn" disabled={pending}>{pending ? "..." : "ثبت آگهی"}</button>
      {state?.error && <p style={{ color: "#dc2626" }}>{state.error}</p>}
      {state?.success && <p style={{ color: "#059669" }}>✅ آگهی ثبت شد!</p>}
    </form>
  );
}
