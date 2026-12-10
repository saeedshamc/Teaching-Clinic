import { searchPosts } from "@/lib/posts";
import Link from "next/link";
import SearchBox from "@/components/SearchBox";

export const dynamic = "force-dynamic";

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const results = q ? await searchPosts(q) : [];

  return (
    <main className="container">
      <h1>جستجو</h1>
      <SearchBox defaultValue={q} />
      {q && (
        <p style={{ color: "#64748b", marginBottom: "1rem" }}>
          {results.length} نتیجه برای «{q}»
        </p>
      )}
      {results.map((p) => (
        <article key={p.slug} className="post-card">
          <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
          <p className="date">{p.date} • {p.category}</p>
          <p>{p.excerpt}</p>
        </article>
      ))}
      {q && results.length === 0 && <p style={{ color: "#64748b" }}>نتیجه‌ای یافت نشد.</p>}
    </main>
  );
}
