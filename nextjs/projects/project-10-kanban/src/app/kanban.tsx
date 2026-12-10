"use client";

import { useState, useEffect } from "react";
import { columns, initialCards, type Card, type ColumnId } from "@/lib/types";

const KEY = "kanban-v1";

export default function Kanban() {
  const [cards, setCards] = useState<Card[]>(initialCards);
  const [newTitle, setNewTitle] = useState<Record<ColumnId, string>>({ todo: "", progress: "", done: "" });
  const [dragId, setDragId] = useState<number | null>(null);
  const [overCol, setOverCol] = useState<ColumnId | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setCards(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(cards)); }, [cards, loaded]);

  function addCard(col: ColumnId) {
    const title = newTitle[col].trim();
    if (!title) return;
    setCards((p) => [...p, { id: Date.now(), title, column: col }]);
    setNewTitle((p) => ({ ...p, [col]: "" }));
  }

  function onDrop(col: ColumnId) {
    if (dragId == null) return;
    setCards((p) => p.map((c) => (c.id === dragId ? { ...c, column: col } : c)));
    setDragId(null);
    setOverCol(null);
  }

  return (
    <div className="board">
      {columns.map((col) => (
        <div
          key={col.id}
          className={`column ${overCol === col.id ? "drag-over" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setOverCol(col.id); }}
          onDragLeave={() => setOverCol(null)}
          onDrop={() => onDrop(col.id)}
        >
          <h2>{col.title} ({cards.filter((c) => c.column === col.id).length})</h2>
          {cards.filter((c) => c.column === col.id).map((c) => (
            <div
              key={c.id}
              className="card-item"
              draggable
              onDragStart={() => setDragId(c.id)}
              onDragEnd={() => { setDragId(null); setOverCol(null); }}
            >
              {c.title}
              {c.label && <div className="label">{c.label}</div>}
            </div>
          ))}
          <div className="add-form">
            <input
              value={newTitle[col.id]}
              onChange={(e) => setNewTitle((p) => ({ ...p, [col.id]: e.target.value }))}
              onKeyDown={(e) => e.key === "Enter" && addCard(col.id)}
              placeholder="کارت جدید..."
            />
            <button onClick={() => addCard(col.id)}>+</button>
          </div>
        </div>
      ))}
    </div>
  );
}
