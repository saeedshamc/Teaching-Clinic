"use client";

import { useState } from "react";
import type { Recipe } from "@/lib/recipes";

export default function RecipeClient({ recipe }: { recipe: Recipe }) {
  const [servings, setServings] = useState(recipe.servings);
  const ratio = servings / recipe.servings;

  return (
    <>
      <button className="print-btn" onClick={() => window.print()}>🖨 چاپ دستور</button>
      <div className="scaler-controls">
        <label>تعداد نفرات:</label>
        <button onClick={() => setServings(Math.max(1, servings - 1))}>−</button>
        <span>{servings}</span>
        <button onClick={() => setServings(servings + 1)}>+</button>
      </div>

      <h2 style={{ marginTop: "1.5rem" }}>مواد لازم ({servings} نفر)</h2>
      <ul style={{ margin: ".8rem 0", paddingRight: "1.5rem", lineHeight: 2 }}>
        {recipe.ingredients.map((i, idx) => (
          <li key={idx}>
            {i.item}: {(i.amount * ratio).toFixed(i.amount % 1 === 0 ? 0 : 1)} {i.unit}
          </li>
        ))}
      </ul>

      <h2>طرز تهیه</h2>
      <ol style={{ margin: ".8rem 0", paddingRight: "1.5rem", lineHeight: 2 }}>
        {recipe.steps.map((s, i) => <li key={i}>{s}</li>)}
      </ol>
    </>
  );
}
