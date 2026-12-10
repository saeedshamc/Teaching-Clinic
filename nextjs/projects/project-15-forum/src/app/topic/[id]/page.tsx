import { getTopic, getComments } from "@/lib/data";
import { notFound } from "next/navigation";
import CommentForm from "./comment-form";

export async function generateStaticParams() {
  const { topics } = await import("@/lib/data");
  return topics.map((t) => ({ id: String(t.id) }));
}

export default async function TopicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const topic = await getTopic(Number(id));
  if (!topic) notFound();
  const comments = await getComments(Number(id));

  return (
    <main className="container">
      <h1>{topic.title}</h1>
      <p style={{ color: "#64748b" }}>{topic.author} • {topic.category}</p>

      <div style={{ marginTop: "1.5rem" }}>
        <h2>نظرات ({comments.length})</h2>
        {comments.map((c) => (
          <div key={c.id} className="comment">
            <div className="author">{c.author} <span style={{ color: "#94a3b8", fontWeight: 400 }}>• {c.at}</span></div>
            <div className="body">{c.body}</div>
          </div>
        ))}
      </div>

      <CommentForm topicId={topic.id} />
    </main>
  );
}
