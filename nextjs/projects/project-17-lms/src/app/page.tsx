import Link from "next/link";
import { getCourses } from "@/lib/courses";

export const revalidate = 300;

export default async function Home() {
  const courses = await getCourses();
  return (
    <>
      <header>
        <h1>آکادمی آنلاین</h1>
        <p>دوره‌های تخصصی برنامه‌نویسی</p>
      </header>
      <main className="container">
        <div className="grid">
          {courses.map((c) => (
            <div key={c.id} className="course">
              <span className="level">{c.level}</span>
              <h3>{c.title}</h3>
              <p style={{ color: "#475569", fontSize: ".9rem" }}>{c.description}</p>
              <div className="meta">{c.instructor} • {c.lessons} درس • {c.hours} ساعت</div>
              <div style={{ marginTop: ".5rem", fontWeight: 700, color: c.price === 0 ? "#059669" : "#1e293b" }}>
                {c.price === 0 ? "رایگان" : `${c.price.toLocaleString()} تومان`}
              </div>
              <Link href={`/course/${c.id}`}>مشاهده دوره ←</Link>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
