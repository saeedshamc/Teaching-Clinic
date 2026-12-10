# جلسه ۳۱ — Server Actions مقدمه

## اهداف یادگیری
- `"use server"` directive را بفهمید.
- Server Action بنویسید — function که روی سرور اجرا می‌شود.
- آن را از Client Component صدا بزنید.
- تفاوت با API Route را درک کنید.

## پیش‌نیازها
- فاز ۳ کامل

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### Server Action چیست؟
Function معمولی که با `"use server"` علامت خورده و روی **سرور** اجرا می‌شود. می‌تواند از Client Component صدا زده شود — بدون API route جداگانه.

### تعریف
```ts
// app/actions.ts
"use server";

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  // database insert
  return { success: true };
}
```

### استفاده در Client Component
```tsx
"use client";
import { createPost } from "@/app/actions";

export function PostForm() {
  return (
    <form action={createPost}>
      <input name="title" />
      <button type="submit">Create</button>
    </form>
  );
}
```

### تفاوت با API Route
| | Server Action | Route Handler |
|---|---|---|
| Invocation | از UI (form, button) | HTTP request |
| Return | مستقیم به component | JSON response |
| Use case | mutations, form submit | REST API, webhooks |

### progressive enhancement
فرم بدون JS هم کار می‌کند — Next آن را به POST تبدیل می‌کند.

## کد جلسه
`src/` — Server Action + form.

## جمع‌بندی
Server Actions = mutations بدون API boilerplate. جلسهٔ بعد فرم‌ها.
