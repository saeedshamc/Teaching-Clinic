import Link from "next/link";
import { getEvents } from "@/lib/events";

export const revalidate = 300;

function fmtDate(iso: string) {
  const d = new Date(iso);
  return { day: d.getDate(), month: d.toLocaleDateString("fa-IR", { month: "long" }) };
}

export default async function Home() {
  const events = await getEvents();
  return (
    <main className="container">
      <h1>🎪 رویدادها</h1>
      {events.map((e) => {
        const { day, month } = fmtDate(e.date);
        return (
          <div key={e.id} className="event">
            <div className="date-box"><span className="day">{day}</span><span className="month">{month}</span></div>
            <div>
              <h3><Link href={`/event/${e.id}`}>{e.title}</Link></h3>
              <div className="meta">{e.location} • {e.organizer} • ظرفیت {e.capacity} نفر</div>
            </div>
          </div>
        );
      })}
    </main>
  );
}
