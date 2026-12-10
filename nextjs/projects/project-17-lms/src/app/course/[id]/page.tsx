import { getCourse, getCourses } from "@/lib/courses";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((c) => ({ id: String(c.id) }));
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = await getCourse(Number(id));
  if (!course) notFound();

  return (
    <main className="container" style={{ maxWidth: "700px" }}>
      <span className="level" style={{ background: "#dbeafe", color: "#1d4ed8", padding: ".2rem .6rem", borderRadius: 999, fontSize: ".75rem" }}>{course.level}</span>
      <h1 style={{ margin: ".8rem 0 .3rem" }}>{course.title}</h1>
      <p style={{ color: "#64748b" }}>{course.instructor} • {course.lessons} درس • {course.hours} ساعت</p>
      <p style={{ margin: "1rem 0" }}>{course.description}</p>
      <div style={{ fontSize: "1.3rem", fontWeight: 700 }}>{course.price === 0 ? "رایگان" : `${course.price.toLocaleString()} تومان`}</div>

      <h2 style={{ marginTop: "2rem" }}>Syllabus</h2>
      <ul className="syllabus">
        {course.syllabus.map((s, i) => (
          <li key={i}>
            {i + 1}. {s.title} <span className="dur">({s.duration})</span>
          </li>
        ))}
      </ul>
      <button style={{ marginTop: "1.5rem", padding: ".8rem 2rem", border: "none", borderRadius: 10, background: "#2563eb", color: "#fff", cursor: "pointer" }}>
        ثبت‌نام در دوره
      </button>
    </main>
  );
}
