"use client";

import { useState, useEffect } from "react";

const KEY = "re-favs";

export function FavoriteButton({ id }: { id: number }) {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    try { setFav(JSON.parse(localStorage.getItem(KEY) ?? "[]").includes(id)); } catch {}
  }, [id]);

  function toggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const list = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    const next = fav ? list.filter((x: number) => x !== id) : [...list, id];
    localStorage.setItem(KEY, JSON.stringify(next));
    setFav(!fav);
  }

  return <button className={`fav-btn ${fav ? "on" : ""}`} onClick={toggle}>{fav ? "❤️" : "🤍"}</button>;
}
