"use client";

import { useState, useEffect, useMemo } from "react";
import { columns, labels, initialCards, type Card, type ColumnId, type LabelId } from "@/lib/types";

const KEY = "kanban-v2";

export default function Kanban() {
  const [cards, setCards] = useState<Card[]>(initialCards);
  const [newTitle, setNewTitle] = useState<Record<ColumnId, string>>({ todo: "", progress: "", done: "" });
  const [newLabel, setNewLabel] = useState<Record<ColumnId, LabelId | "">>({ todo: "", progress: "", done: "" });
  const [dragId, setDragId] = useState<number | null>(null);
  const [overCol, setOverCol] = useState<ColumnId | null>(null);
  const [filterLabel, setFilterLabel] = useState<LabelId | "">("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    try { setCards(JSON.parse(localStorage.getItem(KEY) ?? JSON.stringify(initialCards))); } catch {}
  }, []);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(cards)); }, [cards]);

  const visible = useMemo(() => cards.filter((c) => {
    if (filterLabel && c.label !== filterLabel) return false;
    if (search && !c.title.includes(search)) return false;
    return true;
  }), [cards, filterLabel, search]);

  function addCard(col: ColumnId) {
    const title = newTitle[col].trim();
    if (!title) return;
    setCards((p) => [...p, { id: Date.now(), title, label: newLabel[col] || undefined, column: col }]);
    setNewTitle((p) => ({ ...p, [col]: "" }));
    setNewLabel((p) => ({ ...p, [col]: "" }));
  }

  function onDrop(col: ColumnId) {
    if (dragId == null) return;
    setCards((p) => p.map((c) => (c.id === dragId ? { ...c, column: col } : c)));
    setDragId(null); setOverCol(null);
  }

  const labelColor = (id?: LabelId) => labels.find((l) => l.id === id)?.color;

  return (
    <>
      <div className="filters">
        <input placeholder="جستجو..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={filterLabel} onChange={(e) => setFilterLabel(e.target.value as LabelId | "")}>
          <option value="">همه لیبل‌ها</option>
          {labels.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
        </select>
      </div>
      <div className="board">
        {columns.map((col) => (
          <div
            key={col.id}
            className={`column ${overCol === col.id ? "drag-over" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setOverCol(col.id); }}
            onDragLeave={() => setOverCol(null)}
            onDrop={() => onDrop(col.id)}
          >
            <h2><span className="col-dot" style={{ background: col.color }} />{col.title} ({visible.filter((c) => c.column === col.id).length})</h2>
            {visible.filter((c) => c.column === col.id).map((c) => (
              <div
                key={c.id}
                className="card-item"
                draggable
                onDragStart={() => setDragId(c.id)}
                onDragEnd={() => { setDragId(null); setOverCol(null); }}
              >
                {c.title}
                {c.label && <span className="label-chip" style={{ background: labelColor(c.label) }}>{labels.find((l) => l.id === c.label)?.title}</span>}
                {c.dueDate && <div className="due">📅 {c.dueDate}</div>}
              </div>
            ))}
            <div className="add-form">
              <input
                value={newTitle[col.id]}
                onChange={(e) => setNewTitle((p) => ({ ...p, [col.id]: e.target.value }))}
                onKeyDown={(e) => e.key === "Enter" && addCard(col.id)}
                placeholder="کارت جدید..."
              />
              <select value={newLabel[col.id]} onChange={(e) => setNewLabel((p) => ({ ...p, [col.id]: e.target.value as LabelId | "" }))}>
                <option value="">—</option>
                {labels.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
              </select>
              <button onClick={() => addCard(col.id)}>+</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
