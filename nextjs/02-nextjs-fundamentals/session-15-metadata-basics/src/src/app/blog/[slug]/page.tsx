import type { Metadata } from "next";
import { notFound } from "next/navigation";

const posts: Record<string, { title: string; excerpt: string }> = {
  "hello-world": { title: "Hello World", excerpt: "First post" },
  "nextjs-tips": { title: "Next.js Tips", excerpt: "Best practices" },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return { title: "Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  };
}

export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) notFound();
  return <main><h1>{post.title}</h1><p>{post.excerpt}</p></main>;
}
