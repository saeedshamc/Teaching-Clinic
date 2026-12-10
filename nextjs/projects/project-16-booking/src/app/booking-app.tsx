"use client";

import { useState, useEffect } from "react";
import type { Booking } from "@/lib/types";

const TIMES = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"];
const KEY = "bookings-v1";

export default function BookingApp() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    try { setBookings(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch {}
  }, []);

  function save(list: Booking[]) {
    setBookings(list);
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  const dayBookings = bookings.filter((b) => b.date === date);

  function book() {
    if (!time || !name) return;
    save([...bookings, { id: Date.now(), date, time, name }]);
    setTime(null); setName("");
  }

  return (
    <>
      <div className="card">
        <label>تاریخ</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <label>نام و نام خانوادگی</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="نام شما" />
        <label>ساعت</label>
        <div className="slots">
          {TIMES.map((t) => {
            const booked = dayBookings.some((b) => b.time === t);
            return (
              <div
                key={t}
                className={`slot ${booked ? "booked" : ""} ${time === t ? "selected" : ""}`}
                onClick={() => !booked && setTime(t)}
              >
                {t}
              </div>
            );
          })}
        </div>
        <button style={{ marginTop: "1rem" }} onClick={book} disabled={!time || !name}>رزرو نوبت</button>
      </div>

      {bookings.length > 0 && (
        <div className="card">
          <h3 style={{ marginBottom: ".8rem" }}>نوبت‌های من</h3>
          {bookings.map((b) => (
            <div key={b.id} className="booking" style={{ padding: ".5rem 0", borderBottom: "1px solid #f1f5f9" }}>
              <span>{b.date} — {b.time} — {b.name}</span>
              <button className="cancel" onClick={() => save(bookings.filter((x) => x.id !== b.id))}>لغو</button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
