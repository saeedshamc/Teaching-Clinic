import Link from "next/link";
import { plans } from "@/lib/data";

export const metadata = { title: "قیمت‌گذاری — SaaSify" };

export default function PricingPage() {
  return (
    <main className="section" style={{ maxWidth: 1000, margin: "0 auto", padding: "3rem 1rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "0.5rem" }}>پلن‌های قیمت‌گذاری</h1>
      <p style={{ textAlign: "center", color: "#64748b", marginBottom: "3rem" }}>پلن مناسب تیم خود را انتخاب کنید</p>
      <div className="pricing">
        {plans.map((p) => (
          <div key={p.name} className={`plan ${p.popular ? "popular" : ""}`}>
            {p.popular && <span className="popular-badge">محبوب‌ترین</span>}
            <h3>{p.name}</h3>
            <div className="price">
              {p.custom ? "تماس بگیرید" : `${(p.monthly / 1000).toLocaleString()} هزار`}
              {!p.custom && <span style={{ fontSize: ".9rem", color: "#64748b", fontWeight: 400 }}>/ماه</span>}
            </div>
            <ul>{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            <a href="/contact" className="btn">{p.custom ? "تماس با فروش" : "انتخاب پلن"}</a>
          </div>
        ))}
      </div>
    </main>
  );
}
