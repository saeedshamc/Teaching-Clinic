"use client";

import { useState, useEffect, useMemo } from "react";
import { categories, budgets, type Expense } from "@/lib/types";

const KEY = "expenses-v2";

function currentMonth() {
  return new Date().toISOString().slice(0, 7); // YYYY-MM
}

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [filterMonth, setFilterMonth] = useState(currentMonth());
  const [filterCat, setFilterCat] = useState("");
  const [editing, setEditing] = useState<Expense | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try { setExpenses(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(expenses));
  }, [expenses, loaded]);

  const months = useMemo(() => [...new Set(expenses.map((e) => e.date.slice(0, 7)))].sort().reverse(), [expenses]);

  const filtered = useMemo(() => expenses.filter((e) => {
    if (filterMonth && !e.date.startsWith(filterMonth)) return false;
    if (filterCat && e.category !== filterCat) return false;
    return true;
  }), [expenses, filterMonth, filterCat]);

  const total = filtered.reduce((s, e) => s + e.amount, 0);

  const byCategory = categories.map((c) => {
    const sum = filtered.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0);
    const budget = budgets[c];
    return { cat: c, sum, budget, pct: budget ? Math.min((sum / budget) * 100, 100) : null };
  }).filter((x) => x.sum > 0 || x.budget);

  function add(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !amount) return;
    const entry: Expense = {
      id: editing?.id ?? Date.now(),
      title, amount: Number(amount), category,
      date: new Date().toISOString().slice(0, 10),
    };
    if (editing) {
      setExpenses((p) => p.map((x) => (x.id === editing.id ? entry : x)));
      setEditing(null);
    } else {
      setExpenses((p) => [entry, ...p]);
    }
    setTitle(""); setAmount("");
  }

  function exportCsv() {
    const header = "title,amount,category,date\n";
    const rows = filtered.map((e) => `"${e.title}",${e.amount},${e.category},${e.date}`).join("\n");
    const blob = new Blob(["\uFEFF" + header + rows], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `expenses-${filterMonth || "all"}.csv`; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <div className="summary">
        <div className="box"><div className="v">{total.toLocaleString()}</div><div>مجموع (تومان)</div></div>
        <div className="box"><div className="v">{filtered.length}</div><div>تعداد ثبت‌ها</div></div>
      </div>

      <form onSubmit={add} className="card">
        <h3 style={{ marginBottom: ".8rem" }}>{editing ? "ویرایش هزینه" : "هزینه جدید"}</h3>
        <input placeholder="عنوان" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="number" placeholder="مبلغ" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button type="submit">{editing ? "ذخیره تغییرات" : "افزودن"}</button>
        {editing && <button type="button" onClick={() => { setEditing(null); setTitle(""); setAmount(""); }} style={{ background: "#94a3b8", marginRight: ".5rem" }}>انصراف</button>}
      </form>

      <div className="card filters-bar">
        <select value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)}>
          <option value="">همه ماه‌ها</option>
          {months.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
          <option value="">همه دسته‌ها</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button className="export-btn" onClick={exportCsv}>⬇ خروجی CSV</button>
      </div>

      {byCategory.length > 0 && (
        <div className="card">
          <h3 style={{ marginBottom: "1rem" }}>بودجه به تفکیک دسته</h3>
          {byCategory.map((x) => (
            <div key={x.cat} style={{ marginBottom: ".8rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".9rem" }}>
                <span>{x.cat}</span>
                <span>{x.sum.toLocaleString()}{x.budget ? ` / ${x.budget.toLocaleString()}` : ""}</span>
              </div>
              {x.pct != null && (
                <div className="budget-bar">
                  <div className={`budget-fill ${x.pct > 90 ? "over" : x.pct > 70 ? "warn" : ""}`} style={{ width: `${x.pct}%` }} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {filtered.map((e) => (
        <div key={e.id} className="card expense">
          <div>
            <strong>{e.title}</strong>
            <div className="cat">{e.category} • {e.date}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
            <strong style={{ color: "#dc2626" }}>{e.amount.toLocaleString()}</strong>
            <button className="edit-btn" onClick={() => { setEditing(e); setTitle(e.title); setAmount(String(e.amount)); setCategory(e.category); }}>ویرایش</button>
            <button className="del" onClick={() => setExpenses((p) => p.filter((x) => x.id !== e.id))}>حذف</button>
          </div>
        </div>
      ))}
      {filtered.length === 0 && <p style={{ color: "#64748b", textAlign: "center", marginTop: "2rem" }}>موردی برای نمایش نیست.</p>}
    </>
  );
}
