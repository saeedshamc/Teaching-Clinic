# پاسخ تمرین‌ها — جلسه ۳۲

## آسان
۱. `[state, formAction, isPending]` — state از action، action برای form، pending boolean.
۲. `pending` state از `<form>` parent — برای submit button.

## متوسط
۳. `updatePost(id, formData)` Server Action + form با hidden input `id`.
۴. `if (!title?.trim()) return { error: "Required" }` در action قبل از DB.

## سخت
۵. `<form action={serverAction}>` در Server Component — بدون `"use client"`.
۶. `useOptimistic` — state را optimistic update می‌کند تا revalidate تمام شود.
