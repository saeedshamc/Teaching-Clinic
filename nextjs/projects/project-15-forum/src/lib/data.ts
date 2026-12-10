export interface Topic {
  id: number;
  title: string;
  author: string;
  category: string;
  replies: number;
  excerpt: string;
}

export interface Comment {
  id: number;
  topicId: number;
  author: string;
  body: string;
  at: string;
}

export const topics: Topic[] = [
  { id: 1, title: "بهترین روش یادگیری Next.js؟", author: "علی", category: "عمومی", replies: 12, excerpt: "من تازه شروع کردم و نمی‌دانم از کجا شروع کنم..." },
  { id: 2, title: "مشکل با Server Actions", author: "سارا", category: "پشتیبانی", replies: 5, excerpt: "هنگام submit فرم خطای hydration می‌گیرم" },
  { id: 3, title: "نکات SEO برای Next.js", author: "رضا", category: "SEO", replies: 8, excerpt: "چطور metadata را برای صفحات dynamic تنظیم کنم؟" },
];

export const comments: Comment[] = [
  { id: 1, topicId: 1, author: "مریم", body: "پیشنهاد می‌کنم پروژه بسازید، بهترین راه یادگیری است.", at: "2025-01-10" },
  { id: 2, topicId: 1, author: "حسین", body: "مستندات رسمی + این دوره عالی بود.", at: "2025-01-11" },
];

export async function getTopics(): Promise<Topic[]> { return topics; }
export async function getTopic(id: number): Promise<Topic | undefined> { return topics.find((t) => t.id === id); }
export async function getComments(topicId: number): Promise<Comment[]> { return comments.filter((c) => c.topicId === topicId); }
