import { getPosts, getPost } from "@/lib/posts";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return { title: post?.title ?? "پست" };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <main className="container">
      <article>
        <h1>{post.title}</h1>
        <p className="date" style={{ color: "#64748b" }}>{post.date}</p>
        <div className="content" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </main>
  );
}
