"use client";

import { useState } from "react";
import Link from "next/link";
import type { Recipe } from "@/lib/recipes";

export default function RecipeBrowser({ recipes }: { recipes: Recipe[] }) {
  const [cat, setCat] = useState("همه");
  const cats = ["همه", ...new Set(recipes.map((r) => r.category))];
  const filtered = cat === "همه" ? recipes : recipes.filter((r) => r.category === cat);

  return (
    <>
      <div className="cats">
        {cats.map((c) => (
          <button key={c} className={`cat ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {filtered.map((r) => (
          <div key={r.id} className="recipe">
            <h3>{r.title}</h3>
            <span className="time">⏱ {r.time} دقیقه • {r.servings} نفر</span>
            <p className="ing">{r.ingredients.slice(0, 3).join("، ")}...</p>
            <Link href={`/recipe/${r.id}`}>مشاهده دستور ←</Link>
          </div>
        ))}
      </div>
    </>
  );
}
