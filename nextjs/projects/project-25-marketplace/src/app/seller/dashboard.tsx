"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/marketplace";

export function SellerDashboard({ products, allProducts }: { products: Product[]; allProducts: Product[] }) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("الکترونیک");

  const revenue = products.reduce((s, p) => s + p.price * (p.stock > 0 ? 3 : 0), 0);

  function addProduct() {
    if (!title || !price) return;
    // در production: Server Action → DB insert
    alert(`محصول «${title}» اضافه شد (دمو)`);
    setTitle(""); setPrice(""); setShowForm(false);
  }

  return (
    <>
      <div className="seller-kpis">
        <div className="kpi"><div className="v">{products.length}</div><div>محصولات من</div></div>
        <div className="kpi"><div className="v">{revenue.toLocaleString()}</div><div>فروش تخمینی</div></div>
        <div className="kpi"><div className="v">{products.reduce((s, p) => s + p.reviewCount, 0)}</div><div>نظرات</div></div>
      </div>

      <button className="add-btn" onClick={() => setShowForm(!showForm)}>+ محصول جدید</button>

      {showForm && (
        <div className="add-form">
          <input placeholder="عنوان محصول" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input type="number" placeholder="قیمت (تومان)" value={price} onChange={(e) => setPrice(e.target.value)} />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {[...new Set(allProducts.map((p) => p.category))].map((c) => <option key={c}>{c}</option>)}
          </select>
          <button onClick={addProduct}>افزودن</button>
        </div>
      )}

      <h2>محصولات من</h2>
      <div className="seller-products">
        {products.map((p) => (
          <div key={p.id} className="seller-product">
            <img src={p.images[0]} alt={p.title} />
            <div className="sp-info">
              <Link href={`/product/${p.id}`}><strong>{p.title}</strong></Link>
              <span>{p.price.toLocaleString()} تومان</span>
              <span className="stock">موجودی: {p.stock}</span>
            </div>
            <div className="sp-actions">
              <button>ویرایش</button>
              <button className="danger">حذف</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
