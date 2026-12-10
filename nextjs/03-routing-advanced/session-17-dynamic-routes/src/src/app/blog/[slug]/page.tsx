import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/posts";

interface Props {
  params: Promise<{ slug: string }>;
}

// SSG — در build برای هر post یک صفحهٔ static می‌سازد
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(p => ({ slug: p.slug }));
}

export const dynamicParams = true; // slugهای جدید هم render می‌شوند

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.excerpt}</p>
    </article>
  );
}
