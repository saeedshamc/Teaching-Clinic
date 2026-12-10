"use client";

import { useState } from "react";
import Link from "next/link";
import type { Property } from "@/lib/properties";

export default function PropertyList({ properties }: { properties: Property[] }) {
  const [city, setCity] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rooms, setRooms] = useState("");

  const filtered = properties.filter((p) => {
    if (city && !p.city.includes(city)) return false;
    if (maxPrice && p.price > Number(maxPrice) * 1000000) return false;
    if (rooms && p.rooms !== Number(rooms)) return false;
    return true;
  });

  return (
    <>
      <div className="filters">
        <input placeholder="شهر" value={city} onChange={(e) => setCity(e.target.value)} />
        <input type="number" placeholder="حداکثر قیمت (تومان)" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
        <select value={rooms} onChange={(e) => setRooms(e.target.value)}>
          <option value="">همه اتاق‌ها</option>
          <option value="1">۱ خوابه</option>
          <option value="2">۲ خوابه</option>
          <option value="3">۳ خوابه</option>
          <option value="4">۴+ خوابه</option>
        </select>
      </div>
      <p style={{ color: "#64748b", marginBottom: "1rem" }}>{filtered.length} آگهی</p>
      <div className="grid">
        {filtered.map((p) => (
          <div key={p.id} className="property">
            <div className="img">🏠</div>
            <div className="body">
              <h3><Link href={`/property/${p.id}`}>{p.title}</Link></h3>
              <div className="price">{(p.price / 1000000).toLocaleString()} میلیون تومان</div>
              <div className="specs">
                <span>{p.city}</span>
                {p.rooms > 0 && <span>{p.rooms} خوابه</span>}
                <span>{p.area} متر</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
