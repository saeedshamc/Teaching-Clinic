import Link from "next/link";
import { getPosts } from "@/lib/posts";

export default async function Home() {
  const posts = await getPosts();
  return (
    <main className="container">
      <h1 style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>وبلاگ</h1>
      {posts.map((p) => (
        <article key={p.slug} className="post-card">
          <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
          <p className="date">{p.date}</p>
          <p>{p.excerpt}</p>
        </article>
      ))}
    </main>
  );
}
