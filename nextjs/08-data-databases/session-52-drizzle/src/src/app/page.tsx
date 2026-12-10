import db from "@/db";
import { tasks } from "@/db/schema";

export default async function Home() {
  const allTasks = await db.select().from(tasks).orderBy(tasks.createdAt);

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Tasks (Drizzle)</h1>
      <ul className="space-y-2">
        {allTasks.map((t) => (
          <li key={t.id} className="p-3 bg-white rounded-lg border">
            {t.title} {t.done ? "✓" : ""}
          </li>
        ))}
        {allTasks.length === 0 && <p className="text-gray-500">No tasks yet.</p>}
      </ul>
    </main>
  );
}
