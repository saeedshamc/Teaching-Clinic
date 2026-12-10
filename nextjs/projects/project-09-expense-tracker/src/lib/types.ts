export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
}

export const categories = ["خوراک", "حمل‌ونقل", "اجاره", "سرگرمی", "سلامت", "آموزش", "سایر"];

export const budgets: Record<string, number> = {
  "خوراک": 5000000,
  "حمل‌ونقل": 2000000,
  "سرگرمی": 1500000,
  "سلامت": 1000000,
};
