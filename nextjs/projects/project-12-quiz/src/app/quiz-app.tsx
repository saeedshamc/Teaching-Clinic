"use client";

import { useState, useEffect, useMemo } from "react";
import { quizzes, type Quiz } from "@/lib/quizzes";

type Phase = "select" | "quiz" | "result";

const BEST_KEY = "quiz-best";

export default function QuizApp() {
  const [phase, setPhase] = useState<Phase>("select");
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [best, setBest] = useState<Record<string, number>>({});

  useEffect(() => {
    try { setBest(JSON.parse(localStorage.getItem(BEST_KEY) ?? "{}")); } catch {}
  }, []);

  useEffect(() => {
    if (phase !== "quiz" || !quiz) return;
    if (timeLeft <= 0) { finish(); return; }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timeLeft]);

  function start(q: Quiz) {
    setQuiz(q);
    setAnswers({});
    setCurrent(0);
    setTimeLeft(q.timeLimit);
    setPhase("quiz");
  }

  function answer(qid: number, opt: number) {
    setAnswers((p) => ({ ...p, [qid]: opt }));
  }

  function finish() {
    if (!quiz) return;
    const score = quiz.questions.filter((q) => answers[q.id] === q.correct).length;
    const pct = Math.round((score / quiz.questions.length) * 100);
    const next = { ...best, [quiz.id]: Math.max(best[quiz.id] ?? 0, pct) };
    setBest(next);
    localStorage.setItem(BEST_KEY, JSON.stringify(next));
    setPhase("result");
  }

  const score = useMemo(() => {
    if (!quiz || phase !== "result") return 0;
    return quiz.questions.filter((q) => answers[q.id] === q.correct).length;
  }, [quiz, answers, phase]);

  if (phase === "select") {
    return (
      <>
        <h2 style={{ marginBottom: "1.5rem" }}>آزمون را انتخاب کنید</h2>
        {quizzes.map((q) => (
          <div key={q.id} className="card quiz-card" onClick={() => start(q)}>
            <div>
              <strong>{q.title}</strong>
              <div className="meta">{q.description} • {q.questions.length} سؤال • {Math.floor(q.timeLimit / 60)} دقیقه</div>
            </div>
            {best[q.id] != null && <span className="best">بهترین: {best[q.id]}٪</span>}
          </div>
        ))}
      </>
    );
  }

  if (phase === "result" && quiz) {
    const pct = Math.round((score / quiz.questions.length) * 100);
    return (
      <>
        <div className="result-card">
          <div className="score">{pct}٪</div>
          <div className="label">{score} از {quiz.questions.length} صحیح</div>
          <p style={{ color: "#64748b", marginTop: ".5rem" }}>{quiz.title}</p>
        </div>
        <h3 style={{ margin: "1.5rem 0 .8rem" }}>مرور پاسخ‌ها</h3>
        {quiz.questions.map((q, i) => {
          const user = answers[q.id];
          const ok = user === q.correct;
          return (
            <div key={q.id} className={`card review ${ok ? "ok" : "bad"}`}>
              <div className="q-num">سؤال {i + 1} {ok ? "✓" : "✗"}</div>
              <p>{q.text}</p>
              <div className="options-review">
                {q.options.map((o, j) => (
                  <div key={j} className={`opt ${j === q.correct ? "correct" : ""} ${j === user && j !== q.correct ? "wrong" : ""}`}>
                    {o}
                  </div>
                ))}
              </div>
              {q.explanation && <p className="expl">💡 {q.explanation}</p>}
            </div>
          );
        })}
        <button className="btn-primary" onClick={() => setPhase("select")}>بازگشت</button>
      </>
    );
  }

  // phase === "quiz"
  const q = quiz!.questions[current];
  const answered = Object.keys(answers).length;
  return (
    <>
      <div className="quiz-header">
        <span>{quiz!.title}</span>
        <span className={`timer ${timeLeft < 30 ? "low" : ""}`}>⏱ {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}</span>
      </div>
      <div className="progress-bar"><div style={{ width: `${((current + 1) / quiz!.questions.length) * 100}%` }} /></div>

      <div className="navigator">
        {quiz!.questions.map((qq, i) => (
          <button key={qq.id} className={`nav-btn ${i === current ? "active" : ""} ${answers[qq.id] != null ? "answered" : ""}`} onClick={() => setCurrent(i)}>
            {i + 1}
          </button>
        ))}
        <span className="nav-info">{answered}/{quiz!.questions.length} پاسخ</span>
      </div>

      <div className="card question">
        <div className="q-num">سؤال {current + 1} از {quiz!.questions.length}</div>
        <h3>{q.text}</h3>
        {q.options.map((opt, i) => (
          <button key={i} className={`option ${answers[q.id] === i ? "selected" : ""}`} onClick={() => answer(q.id, i)}>
            {opt}
          </button>
        ))}
      </div>

      <div className="controls">
        <button disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>قبلی</button>
        {current < quiz!.questions.length - 1 ? (
          <button className="btn-primary" onClick={() => setCurrent((c) => c + 1)}>بعدی</button>
        ) : (
          <button className="btn-primary" onClick={finish}>پایان آزمون</button>
        )}
      </div>
    </>
  );
}
