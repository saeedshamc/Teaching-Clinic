export default function RevenueChart({ data }: { data: { month: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: "1rem", height: 200, paddingTop: "1rem" }}>
      {data.map((d) => (
        <div key={d.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: ".4rem" }}>
          <span style={{ fontSize: ".75rem", color: "#64748b" }}>{d.value}M</span>
          <div
            style={{
              width: "100%",
              height: `${(d.value / max) * 140}px`,
              background: "linear-gradient(180deg,#3b82f6,#2563eb)",
              borderRadius: "6px 6px 0 0",
            }}
          />
          <span style={{ fontSize: ".8rem", color: "#475569" }}>{d.month}</span>
        </div>
      ))}
    </div>
  );
}
