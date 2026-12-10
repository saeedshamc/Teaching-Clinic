import { Card } from "@/components/Card";

export default function Home() {
  return (
    <main style={{ padding: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
      <Card title="Card 1" description="CSS Modules demo" />
      <Card title="Card 2" description="Scoped styles" />
    </main>
  );
}
