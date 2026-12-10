import Link from "next/link";
import { courses } from "@/lib/courses";

export const dynamic = "force-dynamic";

export default async function Catalog({
  searchParams,
}: {
  searchParams: Promise<{ level?: string; cat?: string }>;
}) {
  const { level, cat } = await searchParams;
  const levels = ["مقدماتی", "متوسط", "پیشرفته"];
  const cats = [...new Set(courses.map((c) => c.category))];

  const list = courses.filter((c) => {
    if (level && c.level !== level) return false;
    if (cat && c.category !== cat) return false;
    return true;
  });

  return (
    <main className="container">
      <header className="topbar">
        <h1>🎓 آکادمی</h1>
        <Link href="/my-courses" className="my-link">دوره‌های من</Link>
      </header>

      <form className="filters" method="get">
        <select name="level" defaultValue={level ?? ""}>
          <option value="">همه سطح‌ها</option>
          {levels.map((l) => <option key={l}>{l}</option>)}
        </select>
        <select name="cat" defaultValue={cat ?? ""}>
          <option value="">همه دسته‌ها</option>
          {cats.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button type="submit">فیلتر</button>
      </form>

      <div className="grid">
        {list.map((c) => (
          <Link key={c.id} href={`/course/${c.id}`} className="course-card">
            <div className="course-cat">{c.category}</div>
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <div className="meta">
              <span>{c.instructor}</span>
              <span>{c.level}</span>
              <span>{c.lessons.length} درس</span>
            </div>
            <div className="price">{c.price === 0 ? "رایگان" : `${c.price.toLocaleString()} تومان`}</div>
          </Link>
        ))}
      </div>
    </main>
  );
}
