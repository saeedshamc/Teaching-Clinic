# جلسه ۹۶ — امنیت Server Actions و مدیریت Secrets

## اهداف یادگیری
- Server Actions را در برابر حملات محافظت کنید.
- CSRF و input validation را پیاده کنید.
- secrets را به‌درستی مدیریت کنید.

## پیش‌نیازها
- جلسه ۳۷ (امنیت Server Actions)، جلسه ۹۵

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### Server Actions Security
- **Origin check**: Next.js خودکار Origin را چک می‌کند — مطمئن شوید فعال است.
- **CSRF**: Server Actions با cookie session — SameSite=Lax کافی است.
- **Validation**: همیشه Zod schema — هیچ‌گاه input را بدون چک نپذیرید.
- **Authorization**: بررسی session و role داخل action.

```ts
"use server";
import { z } from "zod";
import { auth } from "@/auth";

const schema = z.object({ title: z.string().min(1).max(200) });

export async function createPost(formData: FormData) {
  const session = await auth();
  if (!session?.user) return { error: "Unauthorized" };

  const parsed = schema.safeParse({ title: formData.get("title") });
  if (!parsed.success) return { error: "Invalid input" };

  // business logic
}
```

### Secrets Management
```ts
// ✅ درست — فقط server
const dbUrl = process.env.DATABASE_URL;

// ❌ خطرناک — لو رفتن به client
const secret = process.env.NEXT_PUBLIC_API_SECRET; // نباید NEXT_PUBLIC باشد!
```

- `.env` در `.gitignore`، `.env.example` در git
- در Vercel/Docker secrets را از dashboard/environment inject کنید
- هرگز secret را در client component یا log نگذارید
- rotation: کلیدها را دوره‌ای عوض کنید

## کد جلسه
`src/` — secure server action + env example.

## جمع‌بندی
Validation + auth + secrets hygiene = پایهٔ امنیت. جلسهٔ بعد capstone امنیت.
