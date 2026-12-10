import Link from "next/link";
import { categories, posts } from "@/lib/forum";

export const dynamic = "force-dynamic";

export default async function ForumPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; sort?: string; q?: string }>;
}) {
  const { cat, sort, q } = await searchParams;

  let list = [...posts];
  if (cat) list = list.filter((p) => p.category === cat);
  if (q) list = list.filter((p) => p.title.includes(q) || p.content.includes(q));
  if (sort === "top") list.sort((a, b) => b.votes - a.votes);
  else if (sort === "views") list.sort((a, b) => b.views - a.views);
  else list.sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main className="container">
      <h1>💬 فوروم</h1>

      <form className="toolbar" method="get">
        <input name="q" placeholder="جستجو..." defaultValue={q ?? ""} />
        <select name="cat" defaultValue={cat ?? ""}>
          <option value="">همه دسته‌ها</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select name="sort" defaultValue={sort ?? "newest"}>
          <option value="newest">جدیدترین</option>
          <option value="top">محبوب‌ترین</option>
          <option value="views">پربازدیدترین</option>
        </select>
        <button type="submit">اعمال</button>
      </form>

      <Link href="/new" className="new-btn">+ پست جدید</Link>

      {list.map((p) => (
        <Link key={p.id} href={`/post/${p.id}`} className="post-card">
          <div className="post-main">
            <h3>{p.title}</h3>
            <div className="meta">
              <span className="cat">{p.category}</span>
              <span>{p.author}</span>
              <span>{p.date}</span>
            </div>
          </div>
          <div className="stats">
            <span>▲ {p.votes}</span>
            <span>💬 {p.comments.length}</span>
            <span>👁 {p.views}</span>
          </div>
        </Link>
      ))}
      {list.length === 0 && <p className="empty">پستی یافت نشد.</p>}
    </main>
  );
}
