// services.ts — async functions with typed returns
import type { User, Task, ApiResponse, CreateTaskInput } from "./types";

const API_BASE = "https://jsonplaceholder.typicode.com";

export async function fetchUsers(): Promise<ApiResponse<User[]>> {
  const res = await fetch(`${API_BASE}/users`);
  if (!res.ok) return { data: [], error: `HTTP ${res.status}` };
  return { data: await res.json() };
}

export async function fetchUser(id: number): Promise<User | null> {
  const res = await fetch(`${API_BASE}/users/${id}`);
  if (res.status !== 200) return null;
  return res.json();
}

// Mock task service — in real app this hits your API/DB
const tasks: Task[] = [
  { id: 1, title: "Learn Next.js", status: "in_progress", priority: "high" },
  { id: 2, title: "Build project", status: "todo", priority: "medium" },
];

export async function getTasks(): Promise<Task[]> {
  return tasks;
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const task: Task = { id: tasks.length + 1, ...input };
  tasks.push(task);
  return task;
}
