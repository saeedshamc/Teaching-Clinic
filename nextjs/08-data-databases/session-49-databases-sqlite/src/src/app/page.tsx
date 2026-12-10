import db from "@/lib/db";

export default function Home() {
  const tasks = db.prepare("SELECT * FROM tasks ORDER BY created_at DESC").all() as any[];

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Tasks (SQLite)</h1>
      <ul className="space-y-2">
        {tasks.map((t) => (
          <li key={t.id} className="p-3 bg-white rounded-lg border">
            {t.title} {t.done ? "✓" : ""}
          </li>
        ))}
        {tasks.length === 0 && <p className="text-gray-500">No tasks yet.</p>}
      </ul>
    </main>
  );
}
