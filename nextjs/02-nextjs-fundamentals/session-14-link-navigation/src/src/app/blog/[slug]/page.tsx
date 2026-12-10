import Link from "next/link";
import { notFound } from "next/navigation";

const posts: Record<string, { title: string }> = {
  "hello-world": { title: "Hello World" },
  "nextjs-tips": { title: "Next.js Tips" },
};

export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) notFound();

  return (
    <main>
      <h1>{post.title}</h1>
      <Link href="/blog">← Back to blog</Link>
    </main>
  );
}
