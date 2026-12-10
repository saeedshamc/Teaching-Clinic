export interface Lesson {
  id: string;
  title: string;
  duration: number; // دقیقه
  free: boolean;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  category: string;
  level: "مقدماتی" | "متوسط" | "پیشرفته";
  price: number;
  description: string;
  lessons: Lesson[];
}

export const courses: Course[] = [
  {
    id: "nextjs", title: "Next.js از صفر", instructor: "علی رضایی", category: "برنامه‌نویسی",
    level: "مقدماتی", price: 0,
    description: "آموزش کامل Next.js از نصب تا استقرار",
    lessons: [
      { id: "l1", title: "معرفی Next.js", duration: 20, free: true },
      { id: "l2", title: "App Router", duration: 35, free: true },
      { id: "l3", title: "Server Components", duration: 45, free: false },
      { id: "l4", title: "Server Actions", duration: 40, free: false },
      { id: "l5", title: "دیتابیس و Prisma", duration: 60, free: false },
      { id: "l6", title: "استقرار روی Vercel", duration: 30, free: false },
    ],
  },
  {
    id: "react", title: "React پیشرفته", instructor: "مریم کاظمی", category: "برنامه‌نویسی",
    level: "متوسط", price: 500000,
    description: "هوک‌های پیشرفته، Performance و الگوهای طراحی",
    lessons: [
      { id: "l1", title: "مرور هوک‌ها", duration: 30, free: true },
      { id: "l2", title: "useReducer و Context", duration: 45, free: false },
      { id: "l3", title: "Performance Optimization", duration: 50, free: false },
      { id: "l4", title: "Custom Hooks", duration: 40, free: false },
    ],
  },
  {
    id: "ts", title: "TypeScript", instructor: "رضا محمدی", category: "برنامه‌نویسی",
    level: "مقدماتی", price: 300000,
    description: "تایپ‌ها، جنریک‌ها و ابزارهای TS",
    lessons: [
      { id: "l1", title: "چرا TypeScript؟", duration: 25, free: true },
      { id: "l2", title: "Interface و Type", duration: 40, free: false },
      { id: "l3", title: "Generics", duration: 50, free: false },
    ],
  },
  {
    id: "ui", title: "طراحی UI با Tailwind", instructor: "سارا احمدی", category: "طراحی",
    level: "مقدماتی", price: 0,
    description: "ساخت رابط کاربری مدرن با Tailwind CSS",
    lessons: [
      { id: "l1", title: "مبانی Tailwind", duration: 30, free: true },
      { id: "l2", title: "Responsive Design", duration: 40, free: false },
      { id: "l3", title: "Dark Mode", duration: 35, free: false },
    ],
  },
];

export function getCourse(id: string) {
  return courses.find((c) => c.id === id);
}
