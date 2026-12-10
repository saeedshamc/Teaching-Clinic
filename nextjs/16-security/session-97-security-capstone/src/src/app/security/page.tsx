export default function SecurityPage() {
  const checks = [
    { item: "Security headers", status: "done" },
    { item: "Zod validation on actions", status: "done" },
    { item: "Auth checks", status: "done" },
    { item: "Secrets hygiene (.env.example)", status: "done" },
    { item: "Rate limiting", status: "todo" },
    { item: "Dependency audit (npm audit)", status: "todo" },
  ];

  return (
    <main className="min-h-screen p-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Security Audit</h1>
      <ul className="space-y-2">
        {checks.map((c) => (
          <li key={c.item} className="flex items-center gap-3 p-3 bg-white rounded border">
            <span>{c.status === "done" ? "✅" : "⚠️"}</span>
            <span>{c.item}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
