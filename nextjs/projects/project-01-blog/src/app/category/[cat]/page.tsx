import { getPostsByCategory } from "@/lib/posts";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const { getCategories } = await import("@/lib/posts");
  const cats = await getCategories();
  return cats.map((cat) => ({ cat }));
}

export default async function CategoryPage({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  const category = decodeURIComponent(cat);
  const posts = await getPostsByCategory(category);
  if (posts.length === 0) notFound();

  return (
    <main className="container">
      <h1>دسته: {category}</h1>
      <p style={{ color: "#64748b", margin: "0.5rem 0 1.5rem" }}>{posts.length} پست</p>
      {posts.map((p) => (
        <article key={p.slug} className="post-card">
          <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
          <p className="date">{p.date} • {p.readingTime} دقیقه</p>
          <p>{p.excerpt}</p>
        </article>
      ))}
    </main>
  );
}
