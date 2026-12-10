"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { events, type MyTicket } from "@/lib/events";

const KEY = "my-tickets-v2";

export default function MyTickets() {
  const [tickets, setTickets] = useState<MyTicket[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try { setTickets(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch {}
    setLoaded(true);
  }, []);

  if (!loaded) return <main className="container"><p>در حال بارگذاری...</p></main>;

  return (
    <main className="container">
      <Link href="/" className="back">→ رویدادها</Link>
      <h1>🎫 بلیت‌های من</h1>
      {tickets.length === 0 ? (
        <p className="empty">هنوز بلیتی نخریده‌اید.</p>
      ) : (
        <div className="tickets-list">
          {tickets.map((t) => {
            const event = events.find((e) => e.id === t.eventId);
            return (
              <div key={t.id} className="ticket-card">
                <div className="qr">{t.code}</div>
                <div className="ticket-info">
                  <strong>{event?.title}</strong>
                  <span>{t.ticketType} × {t.quantity}</span>
                  <span>{event ? new Date(event.date).toLocaleDateString("fa-IR") : ""} • {event?.venue}</span>
                  <span className="buyer">{t.buyerName}</span>
                </div>
                <Link href={`/event/${t.eventId}`} className="view">مشاهده رویداد</Link>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
