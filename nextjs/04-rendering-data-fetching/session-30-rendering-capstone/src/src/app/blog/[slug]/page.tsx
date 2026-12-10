import { notFound } from "next/navigation";
import { getPost, getPosts, getComments } from "@/lib/posts";
import { Suspense } from "react";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(p => ({ slug: p.slug }));
}

async function Comments({ slug }: { slug: string }) {
  const comments = await getComments(slug);
  return (
    <div style={{ marginTop: "2rem" }}>
      <h3>Comments</h3>
      {comments.map(c => (
        <div key={c.id} style={{ borderLeft: "3px solid #ccc", paddingLeft: "1rem", marginBottom: "0.5rem" }}>
          <strong>{c.author}</strong>: {c.text}
        </div>
      ))}
    </div>
  );
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article style={{ padding: "1rem", maxWidth: "700px" }}>
      <h1>{post.title}</h1>
      <p><em>By {post.author} — {post.date}</em></p>
      <p>{post.content}</p>

      {/* Dynamic comments — streamed */}
      <Suspense fallback={<p>Loading comments...</p>}>
        <Comments slug={slug} />
      </Suspense>
    </article>
  );
}
