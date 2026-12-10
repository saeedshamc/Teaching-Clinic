import Link from "next/link";
import { products, categories } from "@/lib/marketplace";
import { RoleSwitcher } from "./role-switcher";

export const dynamic = "force-dynamic";

export default async function Marketplace({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; q?: string; min?: string; max?: string }>;
}) {
  const { cat, q, min, max } = await searchParams;

  let list = products;
  if (cat) list = list.filter((p) => p.category === cat);
  if (q) list = list.filter((p) => p.title.includes(q) || p.description.includes(q));
  if (min) list = list.filter((p) => p.price >= Number(min));
  if (max) list = list.filter((p) => p.price <= Number(max));

  return (
    <main className="container">
      <header className="topbar">
        <h1>🛒 Marketplace</h1>
        <nav>
          <Link href="/cart">سبد خرید</Link>
          <Link href="/orders">سفارش‌ها</Link>
          <Link href="/seller">داشبورد فروشنده</Link>
          <RoleSwitcher />
        </nav>
      </header>

      <form className="filters" method="get">
        <input name="q" placeholder="جستجو..." defaultValue={q ?? ""} />
        <select name="cat" defaultValue={cat ?? ""}>
          <option value="">همه دسته‌ها</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="min" type="number" placeholder="حداقل قیمت" defaultValue={min ?? ""} />
        <input name="max" type="number" placeholder="حداکثر قیمت" defaultValue={max ?? ""} />
        <button type="submit">جستجو</button>
      </form>

      <div className="grid">
        {list.map((p) => (
          <Link key={p.id} href={`/product/${p.id}`} className="card">
            <img src={p.images[0]} alt={p.title} />
            <div className="info">
              <span className="cat">{p.category}</span>
              <h3>{p.title}</h3>
              <div className="rating">⭐ {p.rating} ({p.reviewCount})</div>
              <div className="price">{p.price.toLocaleString()} تومان</div>
              <div className="seller">{p.seller}</div>
            </div>
          </Link>
        ))}
      </div>
      {list.length === 0 && <p className="empty">محصولی یافت نشد.</p>}
    </main>
  );
}
