import Link from "next/link";
import { notFound } from "next/navigation";
import { getProperty } from "@/lib/properties";
import { MortgageCalc } from "./mortgage";
import { FavoriteButton } from "../favorite-button";

export default async function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getProperty(Number(id));
  if (!p) notFound();

  const price = p.type === "فروش" ? p.price : p.rent ?? 0;

  return (
    <main className="container">
      <Link href="/" className="back">→ همه آگهی‌ها</Link>
      <div className="detail-hero">
        <img src={p.images[0]} alt={p.title} className="main-img" />
        <FavoriteButton id={p.id} />
      </div>
      <div className="detail-grid">
        <div className="detail-main">
          <h1>{p.title}</h1>
          <div className="price-big">{price.toLocaleString()} تومان{p.type === "اجاره" ? "/ماه" : ""}</div>
          <p className="desc">{p.description}</p>
          <div className="specs">
            <div><span>متراژ</span><strong>{p.area} متر</strong></div>
            <div><span>اتاق</span><strong>{p.rooms} خوابه</strong></div>
            <div><span>طبقه</span><strong>{p.floor}</strong></div>
            <div><span>نوع</span><strong>{p.type}</strong></div>
          </div>
          <h3>امکانات</h3>
          <div className="features">
            {p.features.map((f) => <span key={f} className="feat">✓ {f}</span>)}
          </div>
          <div className="gallery">
            {p.images.slice(1).map((img, i) => <img key={i} src={img} alt="" />)}
          </div>
        </div>
        <div className="detail-side">
          <div className="agent-card">
            <h3>مشاور املاک</h3>
            <strong>{p.agent}</strong>
            <a href={`tel:${p.phone}`} className="call">📞 {p.phone}</a>
            <p className="address">{p.address}</p>
          </div>
          {p.type === "فروش" && <MortgageCalc price={p.price} />}
        </div>
      </div>
    </main>
  );
}
