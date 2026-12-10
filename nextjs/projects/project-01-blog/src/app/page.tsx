import Link from "next/link";
import { getPosts, getCategories } from "@/lib/posts";
import SearchBox from "@/components/SearchBox";

export const revalidate = 3600;

export default async function Home() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <main className="container">
      <h1 style={{ fontSize: "2rem", marginBottom: ".5rem" }}>وبلاگ</h1>
      <p style={{ color: "#64748b", marginBottom: "1rem" }}>مقالات آموزشی Next.js و React</p>

      <SearchBox />

      <div style={{ display: "flex", gap: ".5rem", justifyContent: "center", margin: "1rem 0 2rem", flexWrap: "wrap" }}>
        {categories.map((c) => (
          <Link key={c} href={`/category/${encodeURIComponent(c)}`} className="cat-link">{c}</Link>
        ))}
        <Link href="/about" className="cat-link">درباره</Link>
      </div>

      {featured && (
        <article className="post-card featured">
          <span className="badge">ویژه</span>
          <h2><Link href={`/blog/${featured.slug}`}>{featured.title}</Link></h2>
          <p className="date">{featured.date} • {featured.category} • {featured.readingTime} دقیقه مطالعه</p>
          <p>{featured.excerpt}</p>
        </article>
      )}

      {rest.map((p) => (
        <article key={p.slug} className="post-card">
          <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
          <p className="date">{p.date} • {p.category} • {p.readingTime} دقیقه</p>
          <p>{p.excerpt}</p>
          <div className="tags">
            {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
        </article>
      ))}
    </main>
  );
}
