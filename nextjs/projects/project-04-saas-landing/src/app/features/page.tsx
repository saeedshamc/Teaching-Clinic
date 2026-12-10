const detailFeatures = [
  { title: "Kanban Board", desc: "کارت‌ها را بکشید و رها کنید بین ستون‌ها", icon: "📋" },
  { title: "گزارش Real-time", desc: "داشبورد زنده با WebSocket", icon: "📊" },
  { title: "API کامل", desc: "REST API برای integration", icon: "🔌" },
  { title: "SAML SSO", desc: "Single Sign-On برای Enterprise", icon: "🔐" },
  { title: "Automation", desc: "Rule-based automation برای تسک‌ها", icon: "⚡" },
  { title: "Time Tracking", desc: "ردیابی زمان کار روی هر تسک", icon: "⏱" },
];

export const metadata = { title: "قابلیت‌ها — SaaSify" };

export default function FeaturesPage() {
  return (
    <main className="section" style={{ maxWidth: 1000, margin: "0 auto", padding: "3rem 1rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "0.5rem" }}>همهٔ قابلیت‌ها</h1>
      <p style={{ textAlign: "center", color: "#64748b", marginBottom: "3rem" }}>هر چیزی که برای مدیریت تیم نیاز دارید</p>
      <div className="features">
        {detailFeatures.map((f) => (
          <div key={f.title} className="feature">
            <div style={{ fontSize: "2rem", marginBottom: ".8rem" }}>{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
