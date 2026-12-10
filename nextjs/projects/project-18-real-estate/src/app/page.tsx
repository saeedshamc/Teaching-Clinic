import Link from "next/link";
import { properties } from "@/lib/properties";
import { FavoriteButton } from "./favorite-button";

export const dynamic = "force-dynamic";

export default async function Listings({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; min?: string; max?: string; rooms?: string; q?: string; fav?: string }>;
}) {
  const { type, min, max, rooms, q, fav } = await searchParams;

  let list = properties;
  if (type) list = list.filter((p) => p.type === type);
  if (min) list = list.filter((p) => (p.price || p.rent || 0) >= Number(min));
  if (max) list = list.filter((p) => (p.price || p.rent || 0) <= Number(max));
  if (rooms) list = list.filter((p) => p.rooms === Number(rooms));
  if (q) list = list.filter((p) => p.title.includes(q) || p.address.includes(q));
  if (fav === "1") {
    // فیلتر سمت client انجام می‌شود؛ اینجا فقط لیست را می‌فرستیم
  }

  return (
    <main className="container">
      <h1>🏠 املاک</h1>
      <form className="filters" method="get">
        <input name="q" placeholder="جستجو در عنوان/آدرس" defaultValue={q ?? ""} />
        <select name="type" defaultValue={type ?? ""}>
          <option value="">فروش و اجاره</option>
          <option value="فروش">فروش</option>
          <option value="اجاره">اجاره</option>
        </select>
        <input name="min" type="number" placeholder="حداقل قیمت" defaultValue={min ?? ""} />
        <input name="max" type="number" placeholder="حداکثر قیمت" defaultValue={max ?? ""} />
        <select name="rooms" defaultValue={rooms ?? ""}>
          <option value="">هر اتاقی</option>
          {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} خوابه</option>)}
        </select>
        <button type="submit">جستجو</button>
      </form>

      <div className="grid">
        {list.map((p) => {
          const price = p.type === "فروش" ? p.price : p.rent ?? 0;
          return (
            <div key={p.id} className="card">
              <Link href={`/property/${p.id}`}>
                <img src={p.images[0]} alt={p.title} />
                <div className="info">
                  <span className={`type ${p.type === "فروش" ? "sale" : "rent"}`}>{p.type}</span>
                  <h3>{p.title}</h3>
                  <div className="price">{price.toLocaleString()} تومان{p.type === "اجاره" ? "/ماه" : ""}</div>
                  <div className="meta">{p.area} متر • {p.rooms} خوابه • طبقه {p.floor}</div>
                  <div className="address">{p.address}</div>
                </div>
              </Link>
              <FavoriteButton id={p.id} />
            </div>
          );
        })}
      </div>
      {list.length === 0 && <p className="empty">آگهی‌ای یافت نشد.</p>}
    </main>
  );
}
