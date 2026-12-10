export function BarChart({ data }: { data: { date: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="bar-chart">
      {data.map((d) => (
        <div key={d.date} className="bar-col">
          <div className="bar" style={{ height: `${(d.value / max) * 100}%` }} title={String(d.value)} />
          <span className="label">{d.date}</span>
        </div>
      ))}
    </div>
  );
}
