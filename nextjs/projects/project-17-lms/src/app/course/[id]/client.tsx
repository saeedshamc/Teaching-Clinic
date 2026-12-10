"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { Lesson } from "@/lib/courses";

const ENROLL_KEY = "lms-enrolled";
const PROGRESS_KEY = "lms-progress";

export function EnrollButton({ courseId }: { courseId: string }) {
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    try { setEnrolled(JSON.parse(localStorage.getItem(ENROLL_KEY) ?? "[]").includes(courseId)); } catch {}
  }, [courseId]);

  function enroll() {
    const list = JSON.parse(localStorage.getItem(ENROLL_KEY) ?? "[]");
    if (!list.includes(courseId)) {
      list.push(courseId);
      localStorage.setItem(ENROLL_KEY, JSON.stringify(list));
    }
    setEnrolled(true);
  }

  if (enrolled) {
    return <Link href={`/course/${courseId}/learn`} className="btn enrolled">ادامه یادگیری →</Link>;
  }
  return <button className="btn" onClick={enroll}>ثبت‌نام در دوره</button>;
}

export function LessonTracker({ courseId, lessons }: { courseId: string; lessons: Lesson[] }) {
  const [done, setDone] = useState<string[]>([]);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(`${PROGRESS_KEY}-${courseId}`) ?? "[]"));
      setEnrolled(JSON.parse(localStorage.getItem(ENROLL_KEY) ?? "[]").includes(courseId));
    } catch {}
  }, [courseId]);

  function toggle(id: string) {
    const next = done.includes(id) ? done.filter((x) => x !== id) : [...done, id];
    setDone(next);
    localStorage.setItem(`${PROGRESS_KEY}-${courseId}`, JSON.stringify(next));
  }

  const pct = lessons.length ? Math.round((done.length / lessons.length) * 100) : 0;

  if (!enrolled) {
    return (
      <div className="lessons locked">
        <p>برای مشاهدهٔ سرفصل‌ها ابتدا در دوره ثبت‌نام کنید.</p>
      </div>
    );
  }

  return (
    <div className="progress-wrap">
      <div className="progress-info">
        <span>پیشرفت شما: {done.length}/{lessons.length} درس</span>
        <strong>{pct}٪</strong>
      </div>
      <div className="progress-bar"><div style={{ width: `${pct}%` }} /></div>
      <div className="lessons">
        {lessons.map((l, i) => (
          <div key={l.id} className={`lesson ${done.includes(l.id) ? "done" : ""}`}>
            <button className="check" onClick={() => toggle(l.id)}>{done.includes(l.id) ? "✓" : ""}</button>
            <span className="num">{i + 1}</span>
            <div className="l-info">
              <span className="l-title">{l.title}</span>
              {l.free && <span className="free">پیش‌نمایش رایگان</span>}
            </div>
            <span className="dur">{l.duration} دقیقه</span>
          </div>
        ))}
      </div>
    </div>
  );
}
