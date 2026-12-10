"use client";

export function Toc({ headings }: { headings: string[] }) {
  return (
    <ul>
      {headings.map((h, i) => (
        <li key={i}>
          <a href={`#${h.toLowerCase().replace(/\s/g, "-")}`}>{h}</a>
        </li>
      ))}
    </ul>
  );
}
