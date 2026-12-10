"use client";

import { useState, useEffect, useMemo } from "react";
import type { ShortLink } from "@/lib/links";
import { generateCode, isValidUrl } from "@/lib/links";

const KEY = "short-links-v2";

export default function Shortener() {
  const [links, setLinks] = useState<ShortLink[]>([]);
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const [showQr, setShowQr] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try { setLinks(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(links)); }, [links, loaded]);

  const totalClicks = useMemo(() => links.reduce((s, l) => s + l.clicks, 0), [links]);

  function add() {
    setError("");
    if (!isValidUrl(url)) { setError("URL معتبر نیست"); return; }
    const code = customCode.trim() || generateCode();
    if (links.some((l) => l.code === code)) { setError("این کد قبلاً استفاده شده"); return; }
    setLinks((p) => [{ code, url, title: title || url, clicks: 0, createdAt: new Date().toISOString() }, ...p]);
    setUrl(""); setTitle(""); setCustomCode("");
  }

  function copy(code: string) {
    navigator.clipboard.writeText(`${window.location.origin}/s/${code}`);
    setCopied(code);
    setTimeout(() => setCopied(""), 1500);
  }

  function qrUrl(code: string) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`${window.location.origin}/s/${code}`)}`;
  }

  return (
    <>
      <div className="stats">
        <div className="stat"><div className="v">{links.length}</div><div>لینک</div></div>
        <div className="stat"><div className="v">{totalClicks}</div><div>کلیک</div></div>
      </div>

      <div className="card">
        <input placeholder="https://example.com" value={url} onChange={(e) => setUrl(e.target.value)} />
        <input placeholder="عنوان (اختیاری)" value={title} onChange={(e) => setTitle(e.target.value)} />
        <div className="code-row">
          <span className="prefix">/s/</span>
          <input placeholder="کد دلخواه (اختیاری)" value={customCode} onChange={(e) => setCustomCode(e.target.value.toLowerCase().replace(/[^a-z0-9]/g, ""))} />
        </div>
        <button onClick={add}>کوتاه کن</button>
        {error && <p className="error">{error}</p>}
      </div>

      {links.map((l) => (
        <div key={l.code} className="card link">
          <div className="info">
            <strong>{l.title}</strong>
            <span className="url">{l.url}</span>
            <span className="meta">{l.clicks} کلیک • {new Date(l.createdAt).toLocaleDateString("fa-IR")}</span>
          </div>
          <div className="actions">
            <code>/s/{l.code}</code>
            <button onClick={() => copy(l.code)}>{copied === l.code ? "کپی شد ✓" : "کپی"}</button>
            <button onClick={() => setShowQr(showQr === l.code ? null : l.code)}>QR</button>
            <button className="danger" onClick={() => setLinks((p) => p.filter((x) => x.code !== l.code))}>حذف</button>
          </div>
          {showQr === l.code && <img className="qr" src={qrUrl(l.code)} alt="QR" />}
        </div>
      ))}
    </>
  );
}
