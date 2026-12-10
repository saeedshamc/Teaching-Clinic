"use client";

import { useState } from "react";
import { photos, type Photo } from "@/lib/photos";

export default function Gallery() {
  const [cat, setCat] = useState("همه");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const cats = ["همه", ...new Set(photos.map((p) => p.category))];
  const filtered = cat === "همه" ? photos : photos.filter((p) => p.category === cat);
  const current = lightbox != null ? photos[lightbox] : null;

  function nav(dir: 1 | -1) {
    if (lightbox == null) return;
    setLightbox((lightbox + dir + photos.length) % photos.length);
  }

  return (
    <>
      <div className="cats">
        {cats.map((c) => (
          <button key={c} className={`cat ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {filtered.map((p) => {
          const idx = photos.indexOf(p);
          return (
            <div key={p.id} className="photo" style={{ background: p.gradient }} onClick={() => setLightbox(idx)}>
              <div className="overlay"><span className="title">{p.title}</span></div>
            </div>
          );
        })}
      </div>

      {current && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="close" onClick={() => setLightbox(null)}>✕</button>
          <button className="nav next" onClick={(e) => { e.stopPropagation(); nav(1); }}>›</button>
          <button className="nav prev" onClick={(e) => { e.stopPropagation(); nav(-1); }}>‹</button>
          <div style={{ width: "70%", height: "60%", background: current.gradient, borderRadius: 12 }} onClick={(e) => e.stopPropagation()} />
          <div className="caption">{current.title} — {current.category}</div>
        </div>
      )}
    </>
  );
}
