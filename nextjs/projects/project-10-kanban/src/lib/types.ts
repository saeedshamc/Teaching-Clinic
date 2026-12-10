export type ColumnId = "todo" | "progress" | "done";
export type LabelId = "bug" | "feature" | "design" | "urgent";

export interface Card {
  id: number;
  title: string;
  description?: string;
  label?: LabelId;
  dueDate?: string;
  column: ColumnId;
}

export const columns: { id: ColumnId; title: string; color: string }[] = [
  { id: "todo", title: "انجام نشده", color: "#64748b" },
  { id: "progress", title: "در حال انجام", color: "#f59e0b" },
  { id: "done", title: "تکمیل شده", color: "#059669" },
];

export const labels: { id: LabelId; title: string; color: string }[] = [
  { id: "bug", title: "باگ", color: "#ef4444" },
  { id: "feature", title: "فیچر", color: "#3b82f6" },
  { id: "design", title: "طراحی", color: "#8b5cf6" },
  { id: "urgent", title: "فوری", color: "#f97316" },
];

export const initialCards: Card[] = [
  { id: 1, title: "طراحی UI", label: "design", column: "todo" },
  { id: 2, title: "رفع باگ لاگین", label: "bug", column: "progress", dueDate: "2025-03-10" },
  { id: 3, title: "نوشتن تست", label: "feature", column: "done" },
  { id: 4, title: "بهینه‌سازی سرعت", label: "urgent", column: "todo", dueDate: "2025-03-05" },
];
