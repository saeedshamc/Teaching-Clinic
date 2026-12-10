import FaqAccordion from "./faq-accordion";

export const metadata = { title: "سوالات متداول — SaaSify" };

export default function FaqPage() {
  return (
    <main className="section" style={{ maxWidth: 700, margin: "0 auto", padding: "3rem 1rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>سوالات متداول</h1>
      <FaqAccordion />
    </main>
  );
}
