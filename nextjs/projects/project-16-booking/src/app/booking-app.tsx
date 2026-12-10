"use client";

import { useState, useEffect, useMemo } from "react";
import { services, timeSlots, getService, type Booking } from "@/lib/booking";

const KEY = "bookings-v2";
type Step = 1 | 2 | 3 | 4;

function today() { return new Date().toISOString().slice(0, 10); }

export default function BookingApp() {
  const [step, setStep] = useState<Step>(1);
  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState(today());
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [tab, setTab] = useState<"new" | "mine">("new");
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try { setBookings(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(bookings)); }, [bookings, loaded]);

  const service = getService(serviceId);
  const slots = useMemo(() => service ? timeSlots(service.duration) : [], [service]);

  // روزهای ماه جاری
  const days = useMemo(() => {
    const d = new Date(date.slice(0, 7) + "-01");
    const count = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    return Array.from({ length: count }, (_, i) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`);
  }, [date]);

  const myBookings = bookings.filter((b) => b.status === "confirmed" && b.date >= today());

  function confirm() {
    setError("");
    if (!name.trim() || !phone.trim()) { setError("نام و تلفن الزامی است"); return; }
    setBookings((p) => [...p, {
      id: Date.now(), serviceId, date, time, name, phone, status: "confirmed",
    }]);
    setStep(4);
  }

  function cancel(id: number) {
    setBookings((p) => p.map((b) => (b.id === id ? { ...b, status: "cancelled" as const } : b)));
  }

  const monthLabel = new Date(date + "T00:00:00").toLocaleDateString("fa-IR", { month: "long", year: "numeric" });

  return (
    <>
      <div className="tabs">
        <button className={tab === "new" ? "on" : ""} onClick={() => setTab("new")}>رزرو جدید</button>
        <button className={tab === "mine" ? "on" : ""} onClick={() => setTab("mine")}>رزروهای من ({myBookings.length})</button>
      </div>

      {tab === "mine" ? (
        <div className="bookings-list">
          {myBookings.length === 0 && <p className="empty">رزروی فعالی ندارید.</p>}
          {myBookings.map((b) => {
            const s = getService(b.serviceId);
            return (
              <div key={b.id} className="card booking">
                <div>
                  <strong>{s?.name}</strong>
                  <div className="meta">{b.date} — {b.time} • {b.name}</div>
                </div>
                <button className="cancel" onClick={() => cancel(b.id)}>لغو</button>
              </div>
            );
          })}
        </div>
      ) : step === 4 ? (
        <div className="success">
          <div className="check">✓</div>
          <h2>رزرو شما ثبت شد!</h2>
          <p>{service?.name} — {date} ساعت {time}</p>
          <button className="btn-primary" onClick={() => { setStep(1); setTab("mine"); }}>مشاهده رزروها</button>
        </div>
      ) : (
        <div className="wizard">
          <div className="steps">
            {["خدمت", "زمان", "اطلاعات"].map((s, i) => (
              <div key={s} className={`step ${step > i + 1 ? "done" : ""} ${step === i + 1 ? "active" : ""}`}>
                <span className="num">{i + 1}</span> {s}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="services">
              {services.map((s) => (
                <button key={s.id} className={`service ${serviceId === s.id ? "selected" : ""}`} onClick={() => setServiceId(s.id)}>
                  <strong>{s.name}</strong>
                  <span>{s.description}</span>
                  <span className="price">{s.price.toLocaleString()} تومان • {s.duration} دقیقه</span>
                </button>
              ))}
              <button className="btn-primary" disabled={!serviceId} onClick={() => setStep(2)}>ادامه</button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3>{monthLabel}</h3>
              <div className="calendar">
                {["ش", "ی", "د", "س", "چ", "پ", "ج"].map((d) => <div key={d} className="cal-head">{d}</div>)}
                {days.map((d) => (
                  <button
                    key={d}
                    className={`cal-day ${date === d ? "selected" : ""} ${d < today() ? "past" : ""}`}
                    disabled={d < today()}
                    onClick={() => setDate(d)}
                  >{Number(d.slice(8))}</button>
                ))}
              </div>
              <h3 style={{ marginTop: "1.5rem" }}>ساعت</h3>
              <div className="slots">
                {slots.map((s) => (
                  <button key={s} className={`slot ${time === s ? "selected" : ""}`} onClick={() => setTime(s)}>{s}</button>
                ))}
              </div>
              <div className="wizard-nav">
                <button onClick={() => setStep(1)}>قبلی</button>
                <button className="btn-primary" disabled={!time} onClick={() => setStep(3)}>ادامه</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="confirm">
              <div className="summary">
                <div><span>خدمت:</span> <strong>{service?.name}</strong></div>
                <div><span>تاریخ:</span> <strong>{date}</strong></div>
                <div><span>ساعت:</span> <strong>{time}</strong></div>
                <div><span>مدت:</span> <strong>{service?.duration} دقیقه</strong></div>
                <div className="total"><span>قیمت:</span> <strong>{service?.price.toLocaleString()} تومان</strong></div>
              </div>
              <input placeholder="نام و نام خانوادگی" value={name} onChange={(e) => setName(e.target.value)} />
              <input placeholder="شماره تلفن" value={phone} onChange={(e) => setPhone(e.target.value)} />
              {error && <p className="error">{error}</p>}
              <div className="wizard-nav">
                <button onClick={() => setStep(2)}>قبلی</button>
                <button className="btn-primary" onClick={confirm}>تأیید رزرو</button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
