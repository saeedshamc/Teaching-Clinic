export default function DonutChart({ segments }: { segments: { label: string; value: number; color: string }[] }) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  let acc = 0;

  const circles = segments.map((seg) => {
    const pct = (seg.value / total) * 100;
    const offset = acc;
    acc += pct;
    return (
      <circle
        key={seg.label}
        cx="50" cy="50" r="40"
        fill="none"
        stroke={seg.color}
        strokeWidth="20"
        strokeDasharray={`${pct} ${100 - pct}`}
        strokeDashoffset={-offset}
        transform="rotate(-90 50 50)"
      />
    );
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
      <svg viewBox="0 0 100 100" style={{ width: 160, height: 160 }}>
        <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="20" />
        {circles}
      </svg>
      <div>
        {segments.map((s) => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: ".5rem", marginBottom: ".4rem", fontSize: ".9rem" }}>
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: s.color, display: "inline-block" }} />
            {s.label}: {s.value}
          </div>
        ))}
      </div>
    </div>
  );
}
