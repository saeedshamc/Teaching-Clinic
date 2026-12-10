import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { posts } from "@/lib/forum";
import { VoteButton, CommentForm } from "./client";

export const dynamic = "force-dynamic";

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = posts.find((p) => p.id === Number(id));
  if (!post) notFound();

  function renderComments(comments: typeof post.comments, depth = 0): ReactNode {
    return comments.map((c) => (
      <div key={c.id} className="comment" style={{ marginRight: depth * 24 }}>
        <div className="comment-head">
          <strong>{c.author}</strong>
          <span>{c.date}</span>
          <VoteButton id={c.id} votes={c.votes} />
        </div>
        <p>{c.text}</p>
        {c.replies && renderComments(c.replies, depth + 1)}
        {depth < 2 && <CommentForm postId={post.id} parentId={c.id} />}
      </div>
    ));
  }

  return (
    <main className="container">
      <Link href="/" className="back">→ بازگشت</Link>
      <article className="post">
        <div className="post-head">
          <h1>{post.title}</h1>
          <div className="meta">
            <span className="cat">{post.category}</span>
            <span>{post.author}</span>
            <span>{post.date}</span>
            <span>👁 {post.views}</span>
          </div>
        </div>
        <p className="content">{post.content}</p>
        <VoteButton id={post.id} votes={post.votes} big />
      </article>

      <h2>نظرات ({post.comments.length})</h2>
      {renderComments(post.comments)}
      <CommentForm postId={post.id} />
    </main>
  );
}
