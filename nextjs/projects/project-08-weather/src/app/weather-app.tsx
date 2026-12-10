"use client";

import { useState } from "react";
import type { WeatherData } from "@/lib/weather";

export default function WeatherApp() {
  const [city, setCity] = useState("tehran");
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function search(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
    if (!res.ok) {
      setError("شهر یافت نشد");
      setData(null);
    } else {
      setData(await res.json());
    }
    setLoading(false);
  }

  return (
    <>
      <form className="search" onSubmit={search}>
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="نام شهر (مثلاً tehran)" />
        <button type="submit" disabled={loading}>{loading ? "..." : "جستجو"}</button>
      </form>
      {error && <p style={{ textAlign: "center", marginBottom: "1rem" }}>{error}</p>}
      {data && (
        <div className="card">
          <div className="temp">{data.temp}°</div>
          <div className="city">{data.city} — {data.description}</div>
          <div className="details">
            <div className="detail"><div className="v">{data.feelsLike}°</div><div className="l">حس دما</div></div>
            <div className="detail"><div className="v">{data.humidity}٪</div><div className="l">رطوبت</div></div>
            <div className="detail"><div className="v">{data.wind} km/h</div><div className="l">باد</div></div>
          </div>
        </div>
      )}
    </>
  );
}
