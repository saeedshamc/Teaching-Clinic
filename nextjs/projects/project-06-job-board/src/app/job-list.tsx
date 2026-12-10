"use client";

import { useState } from "react";
import type { Job } from "@/lib/jobs";

const typeLabels: Record<Job["type"], string> = {
  remote: "دورکاری", onsite: "حضوری", hybrid: "ترکیبی",
};

export default function JobList({ jobs }: { jobs: Job[] }) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");

  const filtered = jobs.filter((j) => {
    const matchQuery = j.title.includes(query) || j.company.includes(query);
    const matchLoc = !location || j.location.includes(location);
    const matchType = !type || j.type === type;
    return matchQuery && matchLoc && matchType;
  });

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
      </div>
      <p style={{ color: "#64748b", marginBottom: "1rem" }}>{filtered.length} آگهی یافت شد</p>
      {filtered.map((j) => (
        <div key={j.id} className="job">
          <h3>{j.title}</h3>
          <p style={{ color: "#475569" }}>{j.company}</p>
          <div className="meta">
            <span>{j.location}</span>
            <span className="badge">{typeLabels[j.type]}</span>
            <span>{j.salary}</span>
          </div>
        </div>
      ))}
    </>
  );
}
