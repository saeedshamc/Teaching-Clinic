import Link from "next/link";
import { events } from "@/lib/events";

export const dynamic = "force-dynamic";

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; city?: string }>;
}) {
  const { cat, city } = await searchParams;
  const cats = [...new Set(events.map((e) => e.category))];
  const cities = [...new Set(events.map((e) => e.city))];

  const list = events.filter((e) => {
    if (cat && e.category !== cat) return false;
    if (city && e.city !== city) return false;
    return true;
  });

  return (
    <main className="container">
      <header className="topbar">
        <h1>🎪 رویدادها</h1>
        <Link href="/my-tickets" className="my-link">بلیت‌های من</Link>
      </header>

      <form className="filters" method="get">
        <select name="cat" defaultValue={cat ?? ""}>
          <option value="">همه دسته‌ها</option>
          {cats.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select name="city" defaultValue={city ?? ""}>
          <option value="">همه شهرها</option>
          {cities.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button type="submit">فیلتر</button>
      </form>

      <div className="grid">
        {list.map((e) => {
          const minPrice = Math.min(...e.tickets.map((t) => t.price));
          return (
            <Link key={e.id} href={`/event/${e.id}`} className="card">
              <img src={e.image} alt={e.title} />
              <div className="info">
                <span className="cat">{e.category}</span>
                <h3>{e.title}</h3>
                <div className="meta">
                  <span>📅 {new Date(e.date).toLocaleDateString("fa-IR", { weekday: "long", day: "numeric", month: "long" })}</span>
                  <span>📍 {e.venue}، {e.city}</span>
                </div>
                <div className="price">از {minPrice.toLocaleString()} تومان</div>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
