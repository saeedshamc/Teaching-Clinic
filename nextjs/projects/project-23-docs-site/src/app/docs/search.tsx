"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { getAllPages } from "@/lib/docs";

export function SearchBox() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    if (!query.trim()) return [];
    return getAllPages().filter((p) =>
      p.title.includes(query) || p.content.includes(query)
    ).slice(0, 5);
  }, [query]);

  return (
    <div className="search-box">
      <input
        placeholder="جستجو در مستندات..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {results.length > 0 && (
        <div className="search-results">
          {results.map((r) => (
            <Link key={r.slug} href={`/docs/${r.slug}`} onClick={() => setQuery("")}>
              {r.title}
              <span>{r.category}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
