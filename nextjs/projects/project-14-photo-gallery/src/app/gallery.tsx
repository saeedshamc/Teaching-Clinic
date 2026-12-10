"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { photos, categories, type Photo } from "@/lib/photos";

type SortMode = "newest" | "likes" | "title";
const FAV_KEY = "gallery-favs";

export default function Gallery() {
  const [selected, setSelected] = useState<Photo | null>(null);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortMode>("newest");
  const [favs, setFavs] = useState<number[]>([]);
  const [onlyFavs, setOnlyFavs] = useState(false);

  useEffect(() => {
    try { setFavs(JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]")); } catch {}
  }, []);
  useEffect(() => { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); }, [favs]);

  const filtered = useMemo(() => {
    let list = photos.filter((p) => {
      if (category && p.category !== category) return false;
      if (onlyFavs && !favs.includes(p.id)) return false;
      if (search && !(`${p.title} ${p.tags.join(" ")}`.includes(search))) return false;
      return true;
    });
    if (sort === "likes") list = [...list].sort((a, b) => b.likes - a.likes);
    if (sort === "title") list = [...list].sort((a, b) => a.title.localeCompare(b.title, "fa"));
    return list;
  }, [category, search, sort, onlyFavs, favs]);

  const openIdx = selected ? filtered.findIndex((p) => p.id === selected.id) : -1;

  const navigate = useCallback((dir: number) => {
    if (!selected || filtered.length === 0) return;
    const idx = filtered.findIndex((p) => p.id === selected.id);
    const next = filtered[(idx + dir + filtered.length) % filtered.length];
    setSelected(next);
  }, [selected, filtered]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!selected) return;
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowLeft") navigate(1);
      if (e.key === "ArrowRight") navigate(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, navigate]);

  function toggleFav(id: number, e: React.MouseEvent) {
    e.stopPropagation();
    setFavs((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  return (
    <>
      <div className="toolbar">
        <input placeholder="جستجو..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">همه دسته‌ها</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value as SortMode)}>
          <option value="newest">جدیدترین</option>
          <option value="likes">محبوب‌ترین</option>
          <option value="title">الفبا</option>
        </select>
        <button className={`fav-filter ${onlyFavs ? "on" : ""}`} onClick={() => setOnlyFavs(!onlyFavs)}>❤️ فقط علاقه‌مندی‌ها</button>
      </div>

      <div className="grid">
        {filtered.map((p) => (
          <div key={p.id} className="photo" onClick={() => setSelected(p)}>
            <img src={p.thumb} alt={p.title} loading="lazy" />
            <button className={`heart ${favs.includes(p.id) ? "on" : ""}`} onClick={(e) => toggleFav(p.id, e)}>
              {favs.includes(p.id) ? "❤️" : "🤍"}
            </button>
            <div className="overlay">
              <span>{p.title}</span>
              <span className="cat">{p.category}</span>
            </div>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <p style={{ textAlign: "center", color: "#64748b", marginTop: "3rem" }}>عکسی یافت نشد.</p>}

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button className="lb-close" onClick={() => setSelected(null)}>✕</button>
          <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); navigate(1); }}>‹</button>
          <img src={selected.url} alt={selected.title} onClick={(e) => e.stopPropagation()} />
          <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); navigate(-1); }}>›</button>
          <div className="lb-info" onClick={(e) => e.stopPropagation()}>
            <strong>{selected.title}</strong>
            <span>{selected.category} • {selected.likes} لایک • {openIdx + 1}/{filtered.length}</span>
            <button className="fav-big" onClick={(e) => toggleFav(selected.id, e)}>
              {favs.includes(selected.id) ? "❤️" : "🤍"} {favs.includes(selected.id) ? "حذف از علاقه‌مندی" : "افزودن به علاقه‌مندی"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
