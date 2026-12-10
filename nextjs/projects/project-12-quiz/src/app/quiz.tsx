"use client";

import { useState } from "react";
import { questions } from "@/lib/questions";

type Phase = "start" | "quiz" | "result";

export default function Quiz() {
  const [phase, setPhase] = useState<Phase>("start");
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);

  const q = questions[idx];
  const score = answers.reduce((s, a, i) => s + (a === questions[i].answer ? 1 : 0), 0);

  function start() {
    setPhase("quiz"); setIdx(0); setAnswers([]); setSelected(null);
  }

  function next() {
    if (selected == null) return;
    const newAnswers = [...answers, selected];
    setAnswers(newAnswers);
    if (idx + 1 >= questions.length) {
      setPhase("result");
    } else {
      setIdx(idx + 1);
      setSelected(null);
    }
  }

  if (phase === "start") {
    return (
      <div className="card">
        <h1>آزمون دانش React و Next.js</h1>
        <p style={{ color: "#64748b", margin: "1rem 0" }}>{questions.length} سوال • بدون محدودیت زمان</p>
        <button className="btn" onClick={start}>شروع آزمون</button>
      </div>
    );
  }

  if (phase === "result") {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="card result">
        <h1>نتیجه آزمون</h1>
        <div className="score">{pct}٪</div>
        <p>{score} از {questions.length} سوال درست</p>
        <button className="btn" onClick={start}>آزمون دوباره</button>
        <div className="review">
          {questions.map((question, i) => (
            <div key={i} className="item">
              <div>{question.q}</div>
              <div className={answers[i] === question.answer ? "correct" : "wrong"}>
                {answers[i] === question.answer ? "✓ درست" : `✗ پاسخ شما: ${question.options[answers[i]]} — درست: ${question.options[question.answer]}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="progress"><div style={{ width: `${((idx + 1) / questions.length) * 100}%` }} /></div>
      <p style={{ color: "#64748b", fontSize: ".85rem" }}>سوال {idx + 1} از {questions.length}</p>
      <div className="q">{q.q}</div>
      <div className="options">
        {q.options.map((opt, i) => (
          <button key={i} className={`option ${selected === i ? "selected" : ""}`} onClick={() => setSelected(i)}>
            {opt}
          </button>
        ))}
      </div>
      <button className="btn" onClick={next} disabled={selected == null}>
        {idx + 1 === questions.length ? "مشاهده نتیجه" : "سوال بعدی"}
      </button>
    </div>
  );
}
