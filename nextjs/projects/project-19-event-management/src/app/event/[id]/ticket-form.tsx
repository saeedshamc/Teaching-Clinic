"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Event, MyTicket } from "@/lib/events";
import { generateTicketCode } from "@/lib/events";

const KEY = "my-tickets-v2";

export function TicketForm({ event }: { event: Event }) {
  const router = useRouter();
  const [ticketId, setTicketId] = useState(event.tickets[0].id);
  const [qty, setQty] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const ticket = event.tickets.find((t) => t.id === ticketId)!;
  const total = ticket.price * qty;

  function buy() {
    setError("");
    if (!name.trim() || !phone.trim()) { setError("نام و تلفن الزامی است"); return; }
    if (qty > ticket.available) { setError("تعداد بلیت بیش از موجودی است"); return; }

    const tickets = JSON.parse(localStorage.getItem(KEY) ?? "[]") as MyTicket[];
    const newTicket: MyTicket = {
      id: Date.now(),
      eventId: event.id,
      ticketType: ticket.name,
      quantity: qty,
      buyerName: name,
      code: generateTicketCode(),
    };
    localStorage.setItem(KEY, JSON.stringify([...tickets, newTicket]));
    router.push("/my-tickets");
  }

  return (
    <div className="ticket-form">
      <div className="tiers">
        {event.tickets.map((t) => (
          <button
            key={t.id}
            className={`tier ${ticketId === t.id ? "selected" : ""}`}
            onClick={() => setTicketId(t.id)}
          >
            <strong>{t.name}</strong>
            <span className="price">{t.price.toLocaleString()} تومان</span>
            <ul>
              {t.perks.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <span className="avail">{t.available} بلیت باقی‌مانده</span>
          </button>
        ))}
      </div>

      <div className="order">
        <label>تعداد بلیت</label>
        <div className="qty">
          <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
          <span>{qty}</span>
          <button onClick={() => setQty(Math.min(ticket.available, qty + 1))}>+</button>
        </div>
        <input placeholder="نام خریدار" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="شماره تلفن" value={phone} onChange={(e) => setPhone(e.target.value)} />
        {error && <p className="error">{error}</p>}
        <div className="total">
          <span>مجموع: <strong>{total.toLocaleString()} تومان</strong></span>
          <button className="buy" onClick={buy}>خرید بلیت</button>
        </div>
      </div>
    </div>
  );
}
