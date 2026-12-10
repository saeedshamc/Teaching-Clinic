export function LineChart({ data, color }: { data: { x: string; y: number }[]; color: string }) {
  const max = Math.max(...data.map((d) => d.y));
  const w = 800, h = 200, pad = 40;
  const points = data.map((d, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = h - pad - (d.y / max) * (h - pad * 2);
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="chart">
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" />
      {data.map((d, i) => {
        const x = pad + (i / (data.length - 1)) * (w - pad * 2);
        const y = h - pad - (d.y / max) * (h - pad * 2);
        return <circle key={i} cx={x} cy={y} r="3" fill={color} />;
      })}
    </svg>
  );
}

export function BarChart({ data, color }: { data: { label: string; value: number }[]; color: string }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="bar-chart">
      {data.map((d) => (
        <div key={d.label} className="bar-col">
          <div className="bar" style={{ height: `${(d.value / max) * 100}%`, background: color }} title={String(d.value)} />
          <span className="label">{d.label.slice(5)}</span>
        </div>
      ))}
    </div>
  );
}

export function DonutChart({ data }: { data: { label: string; value: number; color: string }[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  let offset = 0;
  const r = 60, c = 2 * Math.PI * r;

  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 160 160" className="donut">
        <circle cx="80" cy="80" r={r} fill="none" stroke="#e2e8f0" strokeWidth="20" />
        {data.map((d, i) => {
          const pct = (d.value / total) * 100;
          const dash = (pct / 100) * c;
          const el = (
            <circle
              key={i} cx="80" cy="80" r={r} fill="none"
              stroke={d.color} strokeWidth="20"
              strokeDasharray={`${dash} ${c - dash}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 80 80)"
            />
          );
          offset += dash;
          return el;
        })}
      </svg>
      <div className="donut-legend">
        {data.map((d) => (
          <div key={d.label} className="legend-item">
            <span className="dot" style={{ background: d.color }} />
            <span>{d.label}</span>
            <span className="pct">{((d.value / total) * 100).toFixed(0)}٪</span>
          </div>
        ))}
      </div>
    </div>
  );
}
