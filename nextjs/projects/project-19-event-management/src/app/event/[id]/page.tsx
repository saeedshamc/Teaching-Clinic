import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvent } from "@/lib/events";
import { TicketForm } from "./ticket-form";

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = getEvent(Number(id));
  if (!event) notFound();

  return (
    <main className="container">
      <Link href="/" className="back">→ همه رویدادها</Link>
      <div className="event-hero">
        <img src={event.image} alt={event.title} />
        <div className="event-info">
          <span className="cat">{event.category}</span>
          <h1>{event.title}</h1>
          <div className="meta">
            <span>📅 {new Date(event.date).toLocaleString("fa-IR", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}</span>
            <span>📍 {event.venue}، {event.city}</span>
            <span>🎤 {event.organizer}</span>
          </div>
          <p className="desc">{event.description}</p>
        </div>
      </div>

      <h2>خرید بلیت</h2>
      <TicketForm event={event} />
    </main>
  );
}
