import Link from "next/link";
import { getTopics } from "@/lib/data";

export const revalidate = 60;

export default async function Home() {
  const topics = await getTopics();
  return (
    <>
      <header><h1>فوروم</h1></header>
      <main className="container">
        {topics.map((t) => (
          <div key={t.id} className="topic">
            <h3><Link href={`/topic/${t.id}`}>{t.title}</Link></h3>
            <p style={{ color: "#475569", margin: ".5rem 0" }}>{t.excerpt}</p>
            <div className="meta">{t.author} • {t.category} • {t.replies} پاسخ</div>
          </div>
        ))}
      </main>
    </>
  );
}
