"use client";

import { useState } from "react";

export function TodoApp() {
  const [tasks, setTasks] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, input.trim()]);
      setInput("");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Todo App</h1>
      <div className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Add task..."
          className="flex-1 border rounded px-3 py-2"
        />
        <button onClick={addTask} className="bg-blue-600 text-white rounded px-4 py-2">Add</button>
      </div>
      <ul className="space-y-2">
        {tasks.map((task, i) => (
          <li key={i} className="p-3 bg-white rounded border">{task}</li>
        ))}
      </ul>
    </div>
  );
}
