import { tenants } from "@/lib/tenants";

export default function Home() {
  return (
    <main style={{ maxWidth: 800, margin: "3rem auto", padding: "0 1rem" }}>
      <h1>Our Tenants</h1>
      <p style={{ color: "#64748b" }}>Visit /acme, /globex, or /initech</p>
      <ul style={{ marginTop: "2rem", lineHeight: 2 }}>
        {tenants.map((t) => (
          <li key={t.slug}>
            <a href={`/${t.slug}`}>{t.name}</a> — {t.plan} plan ({t.users} users)
          </li>
        ))}
      </ul>
    </main>
  );
}
