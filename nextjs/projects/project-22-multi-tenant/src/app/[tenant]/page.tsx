import { getTenant } from "@/lib/tenants";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const { tenants } = await import("@/lib/tenants");
  return tenants.map((t) => ({ tenant: t.slug }));
}

export default async function TenantPage({ params }: { params: Promise<{ tenant: string }> }) {
  const { tenant } = await params;
  const t = getTenant(tenant);
  if (!t) notFound();

  return (
    <div style={{ borderTop: `4px solid ${t.color}`, minHeight: "100vh" }}>
      <header style={{ padding: "1.5rem", background: "#0f172a", color: "#fff" }}>
        <h1 style={{ fontSize: "1.4rem" }}>{t.name}</h1>
        <span style={{ color: "#94a3b8", fontSize: ".85rem" }}>Plan: {t.plan}</span>
      </header>
      <main style={{ padding: "2rem", maxWidth: 800, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
          {[
            { label: "Users", value: t.users },
            { label: "Plan", value: t.plan },
            { label: "Status", value: "Active" },
          ].map((s) => (
            <div key={s.label} style={{ background: "#fff", borderRadius: 12, padding: "1.2rem", boxShadow: "0 1px 3px rgba(0,0,0,.08)" }}>
              <div style={{ color: "#64748b", fontSize: ".85rem" }}>{s.label}</div>
              <div style={{ fontSize: "1.5rem", fontWeight: 700 }}>{s.value}</div>
            </div>
          ))}
        </div>
        <p style={{ marginTop: "2rem", color: "#64748b" }}>
          This is the dashboard for <strong>{t.name}</strong>. Each tenant has isolated data and branding.
        </p>
      </main>
    </div>
  );
}
