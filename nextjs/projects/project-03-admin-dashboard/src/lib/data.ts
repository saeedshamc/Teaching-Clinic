export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive";
  joined: string;
}

export const users: User[] = [
  { id: 1, name: "علی رضایی", email: "ali@example.com", role: "admin", status: "active", joined: "2024-03-12" },
  { id: 2, name: "سارا محمدی", email: "sara@example.com", role: "editor", status: "active", joined: "2024-05-20" },
  { id: 3, name: "رضا کریمی", email: "reza@example.com", role: "user", status: "inactive", joined: "2024-08-01" },
  { id: 4, name: "مریم احمدی", email: "maryam@example.com", role: "user", status: "active", joined: "2024-11-15" },
  { id: 5, name: "حسین نوری", email: "hossein@example.com", role: "editor", status: "active", joined: "2025-01-05" },
];

export const monthlyRevenue = [
  { month: "مهر", value: 42 }, { month: "آبان", value: 58 }, { month: "آذر", value: 51 },
  { month: "دی", value: 67 }, { month: "بهمن", value: 74 }, { month: "اسفند", value: 89 },
];
