"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBox({ defaultValue = "" }: { defaultValue?: string }) {
  const router = useRouter();
  const [q, setQ] = useState(defaultValue);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (q.trim()) router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: ".5rem", maxWidth: 500, margin: "1rem auto" }}>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="جستجو در پست‌ها..."
        style={{ flex: 1, padding: ".7rem 1rem", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: ".95rem" }}
      />
      <button type="submit" style={{ padding: ".7rem 1.2rem", border: "none", borderRadius: 8, background: "#2563eb", color: "#fff", cursor: "pointer" }}>
        جستجو
      </button>
    </form>
  );
}
