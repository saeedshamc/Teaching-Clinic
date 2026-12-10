export interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number;
  explanation?: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  timeLimit: number; // ثانیه
  questions: Question[];
}

export const quizzes: Quiz[] = [
  {
    id: "js-basics",
    title: "مبانی JavaScript",
    description: "آزمون مفاهیم پایه JS",
    timeLimit: 120,
    questions: [
      { id: 1, text: "خروجی typeof null چیست؟", options: ["object", "null", "undefined", "number"], correct: 0, explanation: "به دلیل باگ تاریخی JS، typeof null برابر object است" },
      { id: 2, text: "کدام سینتکس برای async function صحیح است؟", options: ["async function", "function async", "a-sync function", "promise function"], correct: 0 },
      { id: 3, text: "let و const در چه اسکوپی تعریف می‌شوند؟", options: ["Block", "Function", "Global only", "Module"], correct: 0 },
      { id: 4, text: "کدام متد آرایه برایmap استفاده می‌شود؟", options: ["arr.map()", "arr.loop()", "arr.each()", "arr.iter()"], correct: 0 },
      { id: 5, text: "=== چه تفاوتی با == دارد؟", options: ["مقایسه نوع هم می‌کند", "فقط مقدار", "async است", "تفاوتی ندارد"], correct: 0 },
    ],
  },
  {
    id: "nextjs",
    title: "Next.js",
    description: "آزمون مفاهیم Next.js App Router",
    timeLimit: 180,
    questions: [
      { id: 1, text: "کدام فایل layout را در App Router تعریف می‌کند؟", options: ["layout.tsx", "_layout.tsx", "app.tsx", "template.tsx"], correct: 0 },
      { id: 2, text: "Server Component با چه دستوری مشخص می‌شود؟", options: ["پیش‌فرض است", "\"use server\"", "\"use client\"", "هیچ‌کدام"], correct: 0 },
      { id: 3, text: "کدام برای داده fetching در Server Component است؟", options: ["async/await", "useEffect", "fetch در client", "axios"], correct: 0 },
      { id: 4, text: "middleware.ts کجا قرار می‌گیرد؟", options: ["src/ یا root", "app/", "pages/", "public/"], correct: 0 },
      { id: 5, text: "کدام روش revalidation است؟", options: ["revalidatePath", "invalidate", "refresh", "reload"], correct: 0 },
    ],
  },
  {
    id: "react",
    title: "React",
    description: "هوک‌ها و مفاهیم React",
    timeLimit: 150,
    questions: [
      { id: 1, text: "useState چه برمی‌گرداند؟", options: ["[state, setState]", "{state, setState}", "state فقط", "setter فقط"], correct: 0 },
      { id: 2, text: "useEffect برای چه استفاده می‌شود؟", options: ["Side effects", "State management", "Routing", "Styling"], correct: 0 },
      { id: 3, text: "key prop در لیست‌ها چه کاری می‌کند؟", options: ["شناسه منحصر‌به‌فرد", "استایل", "event handling", "فرم"], correct: 0 },
      { id: 4, text: "useMemo چه چیزی را memoize می‌کند؟", options: ["مقدار محاسباتی", "کامپوننت", "state", "props"], correct: 0 },
      { id: 5, text: "Context API برای چه استفاده می‌شود؟", options: ["اشتراک state", "Routing", "API calls", "Validation"], correct: 0 },
    ],
  },
];
