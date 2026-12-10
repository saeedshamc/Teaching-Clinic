import Link from "next/link";
import { getPosts } from "@/lib/posts";

export const revalidate = 3600; // ISR — hourly

export default async function Home() {
  const posts = await getPosts();
  return (
    <main style={{ padding: "1rem" }}>
      <h1>Latest Posts</h1>
      <div style={{ display: "grid", gap: "1rem" }}>
        {posts.map(p => (
          <article key={p.slug} style={{ border: "1px solid #eee", padding: "1rem" }}>
            <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
            <p>{p.excerpt}</p>
            <small>By {p.author} — {p.date}</small>
          </article>
        ))}
      </div>
    </main>
  );
}
