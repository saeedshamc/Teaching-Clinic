export interface Comment {
  id: number;
  author: string;
  text: string;
  date: string;
  votes: number;
  replies?: Comment[];
}

export interface Post {
  id: number;
  title: string;
  author: string;
  category: string;
  content: string;
  date: string;
  views: number;
  votes: number;
  comments: Comment[];
}

export const categories = ["عمومی", "برنامه‌نویسی", "طراحی", "بازار کار", "پروژه"];

export const posts: Post[] = [
  {
    id: 1, title: "بهترین منابع یادگیری Next.js", author: "علی", category: "برنامه‌نویسی",
    content: "سلام، برای یادگیری Next.js از کجا شروع کنم؟ مستندات رسمی کافی است یا دوره لازم دارم؟",
    date: "2025-03-01", views: 342, votes: 12,
    comments: [
      { id: 1, author: "مریم", text: "مستندات رسمی عالیه، بعدش پروژه بزن", date: "2025-03-01", votes: 5, replies: [
        { id: 11, author: "علی", text: "ممنون، پروژه کوچیک چی پیشنهاد می‌دی؟", date: "2025-03-02", votes: 2 },
      ]},
      { id: 2, author: "رضا", text: "دوره‌های فارسی هم هست", date: "2025-03-02", votes: 1 },
    ],
  },
  {
    id: 2, title: "RTL در Tailwind", author: "سارا", category: "طراحی",
    content: "چطور در Tailwind RTL را درست تنظیم کنم؟ ms- و me- کار می‌کنند؟",
    date: "2025-03-03", views: 128, votes: 8,
    comments: [
      { id: 3, author: "کیان", text: "بله، ms-* و me-* logical properties هستند", date: "2025-03-03", votes: 4 },
    ],
  },
  {
    id: 3, title: "معرفی پروژه درسی", author: "محمد", category: "پروژه",
    content: "یک وبلاگ ساده با Next.js و markdown ساختم، نظرتون چیه؟",
    date: "2025-03-05", views: 89, votes: 3,
    comments: [],
  },
];
