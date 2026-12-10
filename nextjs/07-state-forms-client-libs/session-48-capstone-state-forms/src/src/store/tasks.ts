"use client";

import { create } from "zustand";

interface Task {
  id: number;
  title: string;
  done: boolean;
}

interface TaskState {
  tasks: Task[];
  addTask: (title: string) => void;
  toggleTask: (id: number) => void;
  removeTask: (id: number) => void;
}

export const useTasks = create<TaskState>((set) => ({
  tasks: [],
  addTask: (title) =>
    set((s) => ({ tasks: [...s.tasks, { id: Date.now(), title, done: false }] })),
  toggleTask: (id) =>
    set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })),
  removeTask: (id) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),
}));
