import { getProperty, getProperties } from "@/lib/properties";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const properties = await getProperties();
  return properties.map((p) => ({ id: String(p.id) }));
}

export default async function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = await getProperty(Number(id));
  if (!p) notFound();

  return (
    <main className="container" style={{ maxWidth: "700px" }}>
      <div style={{ height: 200, background: "linear-gradient(135deg,#94a3b8,#64748b)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem", marginBottom: "1.5rem" }}>🏠</div>
      <h1>{p.title}</h1>
      <p style={{ color: "#059669", fontSize: "1.4rem", fontWeight: 700 }}>{(p.price / 1000000).toLocaleString()} میلیون تومان</p>
      <p style={{ color: "#64748b" }}>{p.city} • {p.type === "apartment" ? "آپارتمان" : p.type === "villa" ? "ویلا" : "دفتر"}</p>
      <div style={{ margin: "1rem 0" }}>
        {p.rooms > 0 && <span style={{ marginLeft: "1rem" }}>{p.rooms} خوابه</span>}
        <span style={{ marginLeft: "1rem" }}>{p.area} متر مربع</span>
      </div>
      <h3>مشخصات</h3>
      <ul style={{ margin: ".8rem 0", paddingRight: "1.5rem", lineHeight: 2 }}>
        {p.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <button style={{ padding: ".8rem 2rem", border: "none", borderRadius: 10, background: "#2563eb", color: "#fff", cursor: "pointer" }}>
        تماس با مشاور
      </button>
    </main>
  );
}
