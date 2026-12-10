"use client";

import { useState } from "react";
import Link from "next/link";
import type { Recipe } from "@/lib/recipes";

const FAV_KEY = "favorite-recipes";

export default function RecipeBrowser({ recipes }: { recipes: Recipe[] }) {
  const [cat, setCat] = useState("همه");
  const [favorites, setFavorites] = useState<Set<number>>(() => {
    if (typeof window === "undefined") return new Set();
    try { return new Set(JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]")); } catch { return new Set(); }
  });
  const [favOnly, setFavOnly] = useState(false);

  const cats = ["همه", ...new Set(recipes.map((r) => r.category))];
  const filtered = recipes.filter((r) =>
    (cat === "همه" || r.category === cat) && (!favOnly || favorites.has(r.id))
  );

  function toggleFav(id: number) {
    const next = new Set(favorites);
    if (next.has(id)) next.delete(id); else next.add(id);
    setFavorites(next);
    localStorage.setItem(FAV_KEY, JSON.stringify([...next]));
  }

  return (
    <>
      <div className="controls">
        <div className="cats">
          {cats.map((c) => (
            <button key={c} className={`cat ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <label className="fav-filter">
          <input type="checkbox" checked={favOnly} onChange={(e) => setFavOnly(e.target.checked)} />
          فقط علاقه‌مندی‌ها
        </label>
      </div>
      <div className="grid">
        {filtered.map((r) => (
          <div key={r.id} className="recipe">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h3>{r.title}</h3>
              <button className={`fav-btn ${favorites.has(r.id) ? "active" : ""}`} onClick={() => toggleFav(r.id)}>
                {favorites.has(r.id) ? "❤️" : "🤍"}
              </button>
            </div>
            <span className="time">⏱ {r.time} دقیقه • {r.servings} نفر • {r.calories} کالری</span>
            <p className="ing">{r.ingredients.slice(0, 3).map((i) => i.item).join("، ")}...</p>
            <Link href={`/recipe/${r.id}`}>مشاهده دستور ←</Link>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <p style={{ textAlign: "center", color: "#92400e", marginTop: "2rem" }}>موردی یافت نشد.</p>}
    </>
  );
}
