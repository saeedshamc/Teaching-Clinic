# جلسه ۶ — TypeScript مبانی

## اهداف یادگیری
- تایپ‌های پایه (string, number, boolean, array, object) را بنویسید.
- Interface و Type را برای props و داده‌ها تعریف کنید.
- Union types و optional fields را بفهمید.
- تایپ `Promise<T>` و async function را بشناسید.

## پیش‌نیازها
- جلسه ۵ + JavaScript مدرن

## مدت زمان پیشنهادی
۹۰ دقیقه

## توضیح تئوری

### چرا TypeScript در Next.js؟
- `params` و `searchParams` در صفحات تایپ می‌خواهند
- Server Actions ورودی‌های تایپ‌شده می‌گیرند
- خطاها در compile-time گرفته می‌شوند نه runtime

### تایپ‌های پایه
```ts
let name: string = "Ali";
let age: number = 30;
let active: boolean = true;
let items: string[] = ["a", "b"];
let user: { id: number; name: string } = { id: 1, name: "Ali" };
```

### Interface و Type
```ts
// Interface — برای object shapes
interface User {
  id: number;
  name: string;
  email?: string;        // optional
  role: "admin" | "user"; // union type
}

// Type — union و intersection
-type Status = "todo" | "in_progress" | "done";
type ID = string | number;
```

### Generic و Promise
```ts
async function fetchUser(id: number): Promise<User> {
  const res = await fetch(`/api/users/${id}`);
  return res.json();
}
```

### در Next.js App Router
```tsx
// page.tsx — params در Next 15 Promise است
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <h1>User {id}</h1>;
}
```

## کد جلسه
`src/` — فایل‌های `.ts` با تایپ‌های مختلف و یک کامپوننت React تایپ‌شده.

## جمع‌بندی
TypeScript در Next.js از همان ابتدا استفاده می‌شود. جلسهٔ بعد React components.
