export interface Question {
  q: string;
  options: string[];
  answer: number;
  explain?: string;
}

export const questions: Question[] = [
  { q: "React چیست؟", options: ["یک فریم‌ورک بک‌اند", "یک کتابخانه UI", "یک دیتابیس", "یک زبان برنامه‌نویسی"], answer: 1 },
  { q: "useState برای چه استفاده می‌شود؟", options: ["fetch داده", "مدیریت state", "routing", "استایل‌دهی"], answer: 1 },
  { q: "Next.js بر پایهٔ چه کتابخانه‌ای ساخته شده؟", options: ["Vue", "Angular", "React", "Svelte"], answer: 2 },
  { q: "Server Component چیست؟", options: ["کامپوننتی که روی سرور رندر می‌شود", "کامپوننت بدون state", "کامپوننت CSS", "کامپوننت موبایل"], answer: 0 },
  { q: "کدام برای SEO بهتر است؟", options: ["CSR", "SSR/SSG", "SPA", "None"], answer: 1 },
];
