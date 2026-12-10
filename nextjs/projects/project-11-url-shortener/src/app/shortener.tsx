"use client";

import { useState } from "react";

export default function Shortener() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data = await res.json();
    if (res.ok) {
      setResult(`${window.location.origin}${data.shortUrl}`);
      setUrl("");
    }
    setLoading(false);
  }

  return (
    <div className="card">
      <h1 style={{ fontSize: "1.5rem", marginBottom: ".5rem" }}>🔗 کوتاه‌کننده لینک</h1>
      <p style={{ color: "#64748b", marginBottom: "1rem" }}>URL طولانی خود را کوتاه کنید</p>
      <form onSubmit={submit}>
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/very-long-url" required />
        <button disabled={loading}>{loading ? "..." : "کوتاه کن"}</button>
      </form>
      {result && (
        <div className="result">
          <strong>لینک کوتاه شما:</strong>
          <br />
          <a href={result}>{result}</a>
        </div>
      )}
    </div>
  );
}
