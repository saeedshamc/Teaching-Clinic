"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { Job } from "@/lib/jobs";

const typeLabels: Record<Job["type"], string> = { remote: "دورکاری", onsite: "حضوری", hybrid: "ترکیبی" };
const levelLabels: Record<Job["level"], string> = { junior: "جونیور", mid: "میدل", senior: "سینیور" };
const SAVED_KEY = "saved-jobs";

export default function JobList({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [level, setLevel] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState<Set<number>>(() => {
    if (typeof window === "undefined") return new Set();
    try { return new Set(JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]")); } catch { return new Set(); }
  });

  function toggleSave(id: number) {
    const next = new Set(saved);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSaved(next);
    localStorage.setItem(SAVED_KEY, JSON.stringify([...next]));
  }

  const filtered = useMemo(() => jobs.filter((j) => {
    const matchQuery = j.title.includes(query) || j.company.includes(query);
    const matchLoc = !location || j.location.includes(location);
    const matchType = !type || j.type === type;
    const matchLevel = !level || j.level === level;
    const matchSaved = !savedOnly || saved.has(j.id);
    return matchQuery && matchLoc && matchType && matchLevel && matchSaved;
  }), [jobs, query, location, type, level, savedOnly, saved]);

  return (
    <>
      <div className="filters">
        <input placeholder="جستجو در عنوان یا شرکت..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <input placeholder="شهر" value={location} onChange={(e) => setLocation(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">همه انواع</option>
          <option value="remote">دورکاری</option>
          <option value="onsite">حضوری</option>
          <option value="hybrid">ترکیبی</option>
        </select>
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="">همه سطوح</option>
          <option value="junior">جونیور</option>
          <option value="mid">میدل</option>
          <option value="senior">سینیور</option>
        </select>
        <label style={{ display: "flex", alignItems: "center", gap: ".4rem" }}>
          <input type="checkbox" checked={savedOnly} onChange={(e) => setSavedOnly(e.target.checked)} />
          فقط ذخیره‌شده‌ها
        </label>
      </div>
      <p style={{ color: "#64748b", marginBottom: "1rem" }}>{filtered.length} آگهی یافت شد</p>
      {filtered.map((j) => (
        <div key={j.id} className="job">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <h3><Link href={`/job/${j.id}`}>{j.title}</Link></h3>
              <p style={{ color: "#475569" }}>{j.company}</p>
              <div className="meta">
                <span>{j.location}</span>
                <span className="badge">{typeLabels[j.type]}</span>
                <span className="badge level">{levelLabels[j.level]}</span>
                <span>{j.salary}</span>
              </div>
            </div>
            <button className="save-btn" onClick={() => toggleSave(j.id)}>
              {saved.has(j.id) ? "🔖" : "🔖"}
            </button>
          </div>
        </div>
      ))}
    </>
  );
}
