"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { getCourse } from "@/lib/courses";

const ENROLL_KEY = "lms-enrolled";
const PROGRESS_KEY = "lms-progress";

export default function LearnPage() {
  const { id } = useParams<{ id: string }>();
  const course = getCourse(id);
  const [enrolled, setEnrolled] = useState<boolean | null>(null);
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    try {
      setEnrolled(JSON.parse(localStorage.getItem(ENROLL_KEY) ?? "[]").includes(id));
      setDone(JSON.parse(localStorage.getItem(`${PROGRESS_KEY}-${id}`) ?? "[]"));
    } catch { setEnrolled(false); }
  }, [id]);

  if (!course) notFound();
  if (enrolled === null) return <main className="container"><p>در حال بارگذاری...</p></main>;
  if (!enrolled) {
    return (
      <main className="container">
        <p>شما در این دوره ثبت‌نام نکرده‌اید.</p>
        <Link href={`/course/${id}`} className="btn">مشاهده دوره</Link>
      </main>
    );
  }

  const nextLesson = course.lessons.find((l) => !done.includes(l.id));

  return (
    <main className="container">
      <Link href={`/course/${id}`} className="back">→ {course.title}</Link>
      <h1>در حال یادگیری: {course.title}</h1>
      {nextLesson ? (
        <div className="next-lesson">
          <h3>درس بعدی</h3>
          <p>{nextLesson.title} — {nextLesson.duration} دقیقه</p>
          <button className="btn" onClick={() => {
            const next = [...done, nextLesson.id];
            setDone(next);
            localStorage.setItem(`${PROGRESS_KEY}-${id}`, JSON.stringify(next));
          }}>علامت‌گذاری به‌عنوان تکمیل‌شده</button>
        </div>
      ) : (
        <div className="complete">🎉 تبریک! همهٔ درس‌ها را تکمیل کردید.</div>
      )}
      <div className="lesson-list">
        {course.lessons.map((l, i) => (
          <div key={l.id} className={`learn-item ${done.includes(l.id) ? "done" : ""}`}>
            <span className="status">{done.includes(l.id) ? "✓" : i + 1}</span>
            <span>{l.title}</span>
            <span className="dur">{l.duration} دقیقه</span>
          </div>
        ))}
      </div>
    </main>
  );
}
