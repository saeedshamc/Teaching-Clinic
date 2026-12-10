# پاسخ تمرین‌ها — جلسه ۳۳

## آسان
۱. `{ success: true, data }` یا `{ success: false, error }` — بدون throw.
۲. TypeScript type را از schema استنباط می‌کند.

## متوسط
۳. `result.error.errors.forEach` → `fieldErrors[path] = message` → در JSX نمایش.
۴. `CommentSchema` در `src/lib/schemas.ts` موجود است.

## سخت
۵. schema را در `lib/` بدون `"use server"` بگذارید — هر دو import می‌کنند.
۶. `z.discriminatedUnion("type", [z.object({type: z.literal("text"), ...}), z.object({type: z.literal("image"), ...})])`.
