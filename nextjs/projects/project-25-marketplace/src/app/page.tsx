import Link from "next/link";
import { listings } from "@/lib/listings";

export const revalidate = 60;

export default function Home() {
  return (
    <main className="container">
      <header>
        <h1>🛒 مارکت‌پلیس</h1>
        <Link href="/sell">+ فروش محصول</Link>
      </header>
      <div className="grid">
        {listings.map((l) => (
          <div key={l.id} className="product">
            <div className="img">📦</div>
            <div className="body">
              <h3>{l.title}</h3>
              <div className="price">{l.price.toLocaleString()} تومان</div>
              <div className="seller">{l.category} • {l.seller} • {l.condition === "new" ? "نو" : "کارکرده"}</div>
              <p style={{ fontSize: ".85rem", color: "#64748b", marginTop: ".4rem" }}>{l.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
