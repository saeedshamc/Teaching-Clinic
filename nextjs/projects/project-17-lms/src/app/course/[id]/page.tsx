import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourse } from "@/lib/courses";
import { EnrollButton, LessonTracker } from "./client";

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = getCourse(id);
  if (!course) notFound();

  const totalMin = course.lessons.reduce((s, l) => s + l.duration, 0);

  return (
    <main className="container">
      <Link href="/" className="back">→ همه دوره‌ها</Link>
      <div className="course-hero">
        <div>
          <span className="badge">{course.category}</span>
          <h1>{course.title}</h1>
          <p className="instructor">{course.instructor} • {course.level}</p>
          <p className="desc">{course.description}</p>
          <div className="stats">
            <span>📚 {course.lessons.length} درس</span>
            <span>⏱ {totalMin} دقیقه</span>
            <span>{course.price === 0 ? "رایگان" : `${course.price.toLocaleString()} تومان`}</span>
          </div>
        </div>
        <EnrollButton courseId={course.id} />
      </div>

      <h2>سرفصل‌ها</h2>
      <LessonTracker courseId={course.id} lessons={course.lessons} />
    </main>
  );
}
