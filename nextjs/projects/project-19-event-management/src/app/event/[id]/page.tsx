import { getEvent, getEvents } from "@/lib/events";
import { notFound } from "next/navigation";
import RsvpButton from "./rsvp-button";

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((e) => ({ id: String(e.id) }));
}

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await getEvent(Number(id));
  if (!event) notFound();

  const d = new Date(event.date);
  const dateStr = d.toLocaleDateString("fa-IR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const timeStr = d.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });

  return (
    <main className="container" style={{ maxWidth: "700px" }}>
      <div className="detail">
        <h1>{event.title}</h1>
        <p style={{ color: "#64748b", marginTop: ".5rem" }}>{event.description}</p>
        <div style={{ margin: "1.5rem 0", lineHeight: 2 }}>
          <div>📅 {dateStr} — {timeStr}</div>
          <div>📍 {event.location}</div>
          <div>👤 برگزارکننده: {event.organizer}</div>
        </div>
        <RsvpButton capacity={event.capacity} />
      </div>
    </main>
  );
}
