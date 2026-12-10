"use client";

import { useState, useEffect } from "react";
import type { Expense } from "@/lib/types";

const categories = ["خوراک", "حمل‌ونقل", "اجاره", "سرگرمی", "سلامت", "سایر"];
const KEY = "expenses-v1";

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setExpenses(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(expenses));
  }, [expenses, loaded]);

  function add(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !amount) return;
    setExpenses((prev) => [
      { id: Date.now(), title, amount: Number(amount), category, date: new Date().toISOString().slice(0, 10) },
      ...prev,
    ]);
    setTitle(""); setAmount("");
  }

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const byCategory = categories.map((c) => ({
    cat: c,
    sum: expenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0),
  })).filter((x) => x.sum > 0);

  return (
    <>
      <div className="summary">
        <div className="box"><div className="v">{total.toLocaleString()}</div><div>مجموع هزینه‌ها (تومان)</div></div>
        <div className="box"><div className="v">{expenses.length}</div><div>تعداد ثبت‌ها</div></div>
      </div>

      <form onSubmit={add} className="card">
        <input placeholder="عنوان (مثلاً ناهار)" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input type="number" placeholder="مبلغ" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button type="submit" style={{ gridColumn: "1/-1" }}>افزودن</button>
      </form>

      {byCategory.length > 0 && (
        <div className="card">
          <h3 style={{ marginBottom: ".8rem" }}>هزینه به تفکیک دسته</h3>
          {byCategory.map((x) => (
            <div key={x.cat} style={{ display: "flex", justifyContent: "space-between", padding: ".4rem 0" }}>
              <span>{x.cat}</span><strong>{x.sum.toLocaleString()}</strong>
            </div>
          ))}
        </div>
      )}

      {expenses.map((e) => (
        <div key={e.id} className="card expense">
          <div>
            <strong>{e.title}</strong>
            <div className="cat">{e.category} • {e.date}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: ".8rem" }}>
            <strong style={{ color: "#dc2626" }}>{e.amount.toLocaleString()}</strong>
            <button className="del" onClick={() => setExpenses((p) => p.filter((x) => x.id !== e.id))}>حذف</button>
          </div>
        </div>
      ))}
    </>
  );
}
