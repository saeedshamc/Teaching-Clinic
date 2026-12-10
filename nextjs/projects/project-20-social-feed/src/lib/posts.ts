export interface Post {
  id: number;
  author: string;
  avatar: string;
  time: string;
  content: string;
  likes: number;
}

const authors = ["علی رضایی", "سارا محمدی", "رضا کریمی", "مریم احمدی", "حسین نوری"];
const contents = [
  "بالاخره پروژه Next.js ام رو دیپلوی کردم! 🚀",
  "کسی Server Actions داره؟",
  "امروز یه trick خوب برای caching پیدا کردم...",
  "بهترین منابع یادگیری React چیه؟",
  "TypeScript واقعاً typed رو نجات می‌ده 🙌",
  "Vercel deploy سریع‌ترین راهه برای Next.js",
];

export function generatePosts(count: number): Post[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    author: authors[i % authors.length],
    avatar: authors[i % authors.length][0],
    time: `${Math.floor(Math.random() * 23) + 1} ساعت پیش`,
    content: contents[i % contents.length],
    likes: Math.floor(Math.random() * 50),
  }));
}

export const PAGE_SIZE = 5;
