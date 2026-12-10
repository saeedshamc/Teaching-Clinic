import Link from "next/link";
import { courses } from "@/lib/courses";

export const dynamic = "force-dynamic";

export default function MyCourses() {
  // دمو: همه دوره‌ها را نشان می‌دهد؛ در production از DB می‌خواند
  return (
    <main className="container">
      <Link href="/" className="back">→ کاتالوگ</Link>
      <h1>دوره‌های من</h1>
      <p style={{ color: "#64748b", marginBottom: "1rem" }}>در این دمو، پیشرفت در localStorage ذخیره می‌شود. صفحهٔ «یادگیری» هر دوره را ببینید.</p>
      <div className="grid">
        {courses.map((c) => (
          <Link key={c.id} href={`/course/${c.id}`} className="course-card">
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <div className="price">{c.lessons.length} درس</div>
          </Link>
        ))}
      </div>
    </main>
  );
}
