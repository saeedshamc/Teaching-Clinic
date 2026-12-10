"use client";

import { useTasks } from "@/store/tasks";

export function TaskList() {
  const tasks = useTasks((s) => s.tasks);
  const toggleTask = useTasks((s) => s.toggleTask);
  const removeTask = useTasks((s) => s.removeTask);

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li key={task.id} className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border">
          <input type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} />
          <span className={task.done ? "line-through text-gray-400" : ""}>{task.title}</span>
          <button onClick={() => removeTask(task.id)} className="ms-auto text-red-500">×</button>
        </li>
      ))}
    </ul>
  );
}
