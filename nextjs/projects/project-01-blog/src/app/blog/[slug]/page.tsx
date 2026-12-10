import { getPosts, getPost, getRelatedPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export const revalidate = 3600;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "پست یافت نشد" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post);

  return (
    <main className="container">
      <article>
        <span className="badge">{post.category}</span>
        <h1 style={{ marginTop: ".8rem" }}>{post.title}</h1>
        <p className="meta">{post.date} • {post.readingTime} دقیقه مطالعه</p>
        <div className="content" dangerouslySetInnerHTML={{ __html: post.content }} />
        <div className="tags" style={{ marginTop: "1.5rem" }}>
          {post.tags.map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
      </article>

      {related.length > 0 && (
        <div className="related">
          <h3>مطالب مرتبط</h3>
          {related.map((r) => (
            <Link key={r.slug} href={`/blog/${r.slug}`}>{r.title}</Link>
          ))}
        </div>
      )}
    </main>
  );
}
