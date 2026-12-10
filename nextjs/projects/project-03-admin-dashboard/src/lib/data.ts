export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "editor" | "user";
  status: "active" | "inactive";
  joined: string;
  lastActive: string;
}

export interface Activity {
  id: number;
  user: string;
  action: string;
  at: string;
}

export const users: User[] = [
  { id: 1, name: "علی رضایی", email: "ali@example.com", role: "admin", status: "active", joined: "2024-03-12", lastActive: "2025-03-01" },
  { id: 2, name: "سارا محمدی", email: "sara@example.com", role: "editor", status: "active", joined: "2024-05-20", lastActive: "2025-02-28" },
  { id: 3, name: "رضا کریمی", email: "reza@example.com", role: "user", status: "inactive", joined: "2024-08-01", lastActive: "2025-01-15" },
  { id: 4, name: "مریم احمدی", email: "maryam@example.com", role: "user", status: "active", joined: "2024-11-15", lastActive: "2025-03-01" },
  { id: 5, name: "حسین نوری", email: "hossein@example.com", role: "editor", status: "active", joined: "2025-01-05", lastActive: "2025-02-27" },
  { id: 6, name: "نگار موسوی", email: "negar@example.com", role: "user", status: "active", joined: "2025-02-10", lastActive: "2025-03-01" },
];

export const monthlyRevenue = [
  { month: "مهر", value: 42 }, { month: "آبان", value: 58 }, { month: "آذر", value: 51 },
  { month: "دی", value: 67 }, { month: "بهمن", value: 74 }, { month: "اسفند", value: 89 },
];

export const activities: Activity[] = [
  { id: 1, user: "علی رضایی", action: "کاربر جدید اضافه کرد", at: "۲ ساعت پیش" },
  { id: 2, user: "سارا محمدی", action: "مقاله منتشر کرد", at: "۵ ساعت پیش" },
  { id: 3, user: "حسین نوری", action: "تنظیمات را تغییر داد", at: "دیروز" },
  { id: 4, user: "مریم احمدی", action: "نظر ثبت کرد", at: "دیروز" },
];

export const topPages = [
  { path: "/", views: 12400 },
  { path: "/blog/hello-nextjs", views: 8200 },
  { path: "/docs", views: 6100 },
  { path: "/pricing", views: 4800 },
];
