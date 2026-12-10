# جلسه ۳۳ — اعتبارسنجی با Zod

## اهداف یادگیری
- `z.object` برای schema تعریف کنید.
- `safeParse` برای validation بدون throw استفاده کنید.
- خطاها را به user-friendly messages تبدیل کنید.
- schema را بین client و server share کنید.

## پیش‌نیازها
- جلسه ۳۲

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### Schema تعریف
```ts
import { z } from "zod";

const PostSchema = z.object({
  title: z.string().min(1, "Title required").max(200),
  content: z.string().max(5000).optional(),
  tags: z.array(z.string()).optional(),
  published: z.boolean().default(false),
});

type PostInput = z.infer<typeof PostSchema>; // TypeScript type
```

### Validation در Server Action
```ts
"use server";
import { PostSchema } from "@/lib/schemas";

export async function createPost(prevState: any, formData: FormData) {
  const raw = {
    title: formData.get("title"),
    content: formData.get("content"),
    published: formData.get("published") === "on",
  };

  const result = PostSchema.safeParse(raw);
  if (!result.success) {
    return { error: result.error.errors[0].message };
  }

  // result.data تایپ‌شده است
  await db.post.create({ data: result.data });
  return { success: true };
}
```

### Field-level errors
```ts
if (!result.success) {
  const fieldErrors: Record<string, string> = {};
  result.error.errors.forEach(e => {
    fieldErrors[e.path[0]] = e.message;
  });
  return { fieldErrors };
}
```

### Shared schema — client + server
```ts
// lib/schemas.ts — بدون "use server" — هر دو می‌توانند import کنند
export const PostSchema = z.object({...});
```

## کد جلسه
`src/` — schema + validation در action.

## جمع‌بندی
Zod = type-safe validation. جلسهٔ بعد Mutations.
