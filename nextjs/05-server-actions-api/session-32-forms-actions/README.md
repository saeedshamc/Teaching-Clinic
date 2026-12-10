# جلسه ۳۲ — فرم‌ها با Server Actions

## اهداف یادگیری
- `<form action={serverAction}>` را بدون JS بنویسید.
- `useActionState` برای pending/error/success states استفاده کنید.
- `useFormStatus` برای submit button state بگیرید.
- فرم‌های complex با Client Components بسازید.

## پیش‌نیازها
- جلسه ۳۱

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### فرم ساده — بدون JS
```tsx
// Server Component — نیازی به "use client" نیست
import { createPost } from "@/app/actions";

export default function Page() {
  return (
    <form action={createPost}>
      <input name="title" required />
      <button type="submit">Create</button>
    </form>
  );
}
```
این بدون هیچ JS کار می‌کند — progressive enhancement.

### useActionState — React 19
```tsx
"use client";
import { useActionState } from "react";
import { createPost } from "@/app/actions";

export function PostForm() {
  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      return await createPost(formData);
    },
    null
  );

  return (
    <form action={formAction}>
      <input name="title" />
      {state?.error && <p>{state.error}</p>}
      <button disabled={isPending}>{isPending ? "Saving..." : "Save"}</button>
    </form>
  );
}
```

### useFormStatus — برای submit button
```tsx
"use client";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "..." : "Submit"}</button>;
}
```

## کد جلسه
`src/` — فرم‌های مختلف با Server Actions.

## جمع‌بندی
Server Actions + forms = mutations بدون boilerplate. جلسهٔ بعد Zod validation.
