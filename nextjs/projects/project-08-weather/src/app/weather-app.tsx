"use client";

import { useState, useEffect } from "react";
import type { WeatherData, ForecastDay } from "@/lib/weather";
import { supportedCities } from "@/lib/weather";

const FAV_KEY = "weather-favorites";

export default function WeatherApp() {
  const [city, setCity] = useState("tehran");
  const [data, setData] = useState<{ current: WeatherData; forecast: ForecastDay[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try { setFavorites(JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]")); } catch {}
    search("tehran");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function search(c?: string) {
    const target = c ?? city;
    setLoading(true);
    setError("");
    const res = await fetch(`/api/weather?city=${encodeURIComponent(target)}`);
    if (!res.ok) {
      setError("شهر یافت نشد");
      setData(null);
    } else {
      setData(await res.json());
    }
    setLoading(false);
  }

  function toggleFav() {
    if (!data) return;
    const key = city.toLowerCase();
    const next = favorites.includes(key) ? favorites.filter((f) => f !== key) : [...favorites, key];
    setFavorites(next);
    localStorage.setItem(FAV_KEY, JSON.stringify(next));
  }

  const isFav = favorites.includes(city.toLowerCase());

  return (
    <>
      <form className="search" onSubmit={(e) => { e.preventDefault(); search(); }}>
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="نام شهر (مثلاً tehran)" list="cities" />
        <datalist id="cities">{supportedCities.map((c) => <option key={c} value={c} />)}</datalist>
        <button type="submit" disabled={loading}>{loading ? "..." : "جستجو"}</button>
        {data && <button type="button" className="fav-btn" onClick={toggleFav}>{isFav ? "❤️" : "🤍"}</button>}
      </form>

      {favorites.length > 0 && (
        <div className="favorites">
          {favorites.map((f) => (
            <button key={f} className="fav-chip" onClick={() => { setCity(f); search(f); }}>{f}</button>
          ))}
        </div>
      )}

      {error && <p style={{ textAlign: "center", marginBottom: "1rem" }}>{error}</p>}

      {data && (
        <>
          <div className="card">
            <div className="temp">{data.current.icon} {data.current.temp}°</div>
            <div className="city">{data.current.city} — {data.current.description}</div>
            <div className="details">
              <div className="detail"><div className="v">{data.current.feelsLike}°</div><div className="l">حس دما</div></div>
              <div className="detail"><div className="v">{data.current.humidity}٪</div><div className="l">رطوبت</div></div>
              <div className="detail"><div className="v">{data.current.wind} km/h</div><div className="l">باد</div></div>
            </div>
          </div>

          {data.forecast.length > 0 && (
            <div className="forecast">
              <h3>پیش‌بینی ۵ روز آینده</h3>
              <div className="forecast-grid">
                {data.forecast.map((d) => (
                  <div key={d.date} className="forecast-day">
                    <div className="f-icon">{d.icon}</div>
                    <div className="f-temp">{d.temp}°</div>
                    <div className="f-date">{new Date(d.date).toLocaleDateString("fa-IR", { weekday: "short" })}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
