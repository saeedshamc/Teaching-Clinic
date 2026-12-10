import prisma from "@/lib/prisma";
import { addTask, toggleTask, deleteTask } from "./actions";

export default async function Home() {
  const tasks = await prisma.task.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <main className="min-h-screen p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Tasks CRUD</h1>
      <form action={addTask} className="flex gap-2 mb-6">
        <input name="title" placeholder="New task..." className="flex-1 border rounded-lg px-3 py-2" />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Add</button>
      </form>
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center gap-3 p-3 bg-white rounded-lg border">
            <form action={toggleTask.bind(null, task.id)}>
              <button type="submit" className="text-lg">{task.done ? "✅" : "⬜"}</button>
            </form>
            <span className={task.done ? "line-through text-gray-400" : ""}>{task.title}</span>
            <form action={deleteTask.bind(null, task.id)} className="ms-auto">
              <button type="submit" className="text-red-500">×</button>
            </form>
          </li>
        ))}
        {tasks.length === 0 && <p className="text-gray-500">No tasks yet.</p>}
      </ul>
    </main>
  );
}
