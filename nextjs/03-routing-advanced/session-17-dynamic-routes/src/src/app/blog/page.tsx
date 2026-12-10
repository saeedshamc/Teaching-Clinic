import Link from "next/link";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-static"; // ISR/SSG friendly

export default async function BlogIndex() {
  const posts = await getPosts();
  return (
    <main>
      <h1>Blog</h1>
      <ul>
        {posts.map(p => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}`}>{p.title}</Link> — {p.excerpt}
          </li>
        ))}
      </ul>
    </main>
  );
}
