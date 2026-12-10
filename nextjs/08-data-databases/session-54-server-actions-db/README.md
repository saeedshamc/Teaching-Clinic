# جلسه ۵۴ — Server Actions با دیتابیس

## اهداف یادگیری
- Server Action را به دیتابیس متصل کنید.
- CRUD کامل را پیاده کنید.
- revalidation را با cache تنظیم کنید.

## پیش‌نیازها
- جلسه ۵۳

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### Server Action با Prisma
```ts
"use server";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function addTask(formData: FormData) {
  const title = formData.get("title") as string;
  await prisma.task.create({ data: { title } });
  revalidatePath("/tasks");
}
```

### Form
```tsx
<form action={addTask}>
  <input name="title" />
  <button type="submit">Add</button>
</form>
```

### Update/Delete
```ts
export async function toggleTask(id: number) {
  const task = await prisma.task.findUnique({ where: { id } });
  await prisma.task.update({ where: { id }, data: { done: !task?.done } });
  revalidatePath("/tasks");
}
```

### نکات
- Server Action در server اجرا می‌شود — مستقیم DB access
- `revalidatePath` cache را invalidate می‌کند
- validation را فراموش نکنید (Zod)

## کد جلسه
`src/` — CRUD کامل با Prisma.

## جمع‌بندی
Server Actions + DB = full-stack بدون API routes. جلسهٔ بعد اتصال به API بیرونی.
