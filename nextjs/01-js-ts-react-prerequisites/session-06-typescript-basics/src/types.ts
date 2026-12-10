// types.ts — core types

export interface User {
  id: number;
  name: string;
  email?: string;
  role: "admin" | "user" | "guest";
  createdAt: Date;
}

export type Status = "todo" | "in_progress" | "done";
export type Priority = "low" | "medium" | "high";

export interface Task {
  id: number;
  title: string;
  status: Status;
  priority: Priority;
  assignee?: User;
  dueDate?: string;
}

// Generic response wrapper
export interface ApiResponse<T> {
  data: T;
  error?: string;
  total?: number;
}

// Utility types
export type CreateTaskInput = Omit<Task, "id" | "assignee">;
export type UpdateTaskInput = Partial<CreateTaskInput>;
