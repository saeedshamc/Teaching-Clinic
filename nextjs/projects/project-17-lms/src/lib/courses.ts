export interface Course {
  id: number;
  title: string;
  instructor: string;
  level: "مقدماتی" | "متوسط" | "پیشرفته";
  lessons: number;
  hours: number;
  price: number;
  description: string;
  syllabus: { title: string; duration: string }[];
}

export const courses: Course[] = [
  {
    id: 1, title: "Next.js از صفر تا صد", instructor: "علی محمدی", level: "مقدماتی",
    lessons: 40, hours: 20, price: 0,
    description: "آموزش کامل Next.js 15 با App Router",
    syllabus: [
      { title: "مبانی React", duration: "2h" },
      { title: "App Router", duration: "4h" },
      { title: "Server Components", duration: "3h" },
      { title: "Server Actions", duration: "3h" },
    ],
  },
  {
    id: 2, title: "TypeScript پیشرفته", instructor: "سارا احمدی", level: "پیشرفته",
    lessons: 25, hours: 15, price: 500000,
    description: "Generics، utility types و advanced patterns",
    syllabus: [
      { title: "Generics", duration: "4h" },
      { title: "Conditional Types", duration: "3h" },
      { title: "Type Guards", duration: "2h" },
    ],
  },
  {
    id: 3, title: "React Hooks عمیق", instructor: "رضا کریمی", level: "متوسط",
    lessons: 30, hours: 12, price: 300000,
    description: "useEffect، useMemo، useCallback و custom hooks",
    syllabus: [
      { title: "useEffect عمیق", duration: "3h" },
      { title: "Custom Hooks", duration: "4h" },
      { title: "Performance", duration: "2h" },
    ],
  },
];

export async function getCourses(): Promise<Course[]> { return courses; }
export async function getCourse(id: number): Promise<Course | undefined> { return courses.find((c) => c.id === id); }
