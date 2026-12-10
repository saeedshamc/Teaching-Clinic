"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div style={{ maxWidth: 600, margin: "4rem auto", padding: "2rem", textAlign: "center" }}>
      <h2 style={{ marginBottom: ".5rem" }}>خطایی رخ داد</h2>
      <p style={{ color: "#64748b", marginBottom: "1.5rem" }}>{error.message}</p>
      <button onClick={reset} style={{ padding: ".7rem 1.5rem", border: "none", borderRadius: 8, background: "#2563eb", color: "#fff", cursor: "pointer" }}>
        تلاش مجدد
      </button>
    </div>
  );
}
