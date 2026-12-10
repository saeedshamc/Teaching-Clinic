export type ColumnId = "todo" | "progress" | "done";

export interface Card { id: number; title: string; label?: string; column: ColumnId; }

export const columns: { id: ColumnId; title: string }[] = [
  { id: "todo", title: "انجام نشده" },
  { id: "progress", title: "در حال انجام" },
  { id: "done", title: "تکمیل شده" },
];

export const initialCards: Card[] = [
  { id: 1, title: "طراحی UI", label: "design", column: "todo" },
  { id: 2, title: "پیاده‌سازی API", label: "backend", column: "progress" },
  { id: 3, title: "نوشتن تست", label: "qa", column: "done" },
];
