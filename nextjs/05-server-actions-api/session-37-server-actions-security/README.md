# جلسه ۳۷ — امنیت Server Actions

## اهداف یادگیری
- CSRF protection داخلی Next.js را بفهمید.
- origin check را بررسی کنید.
- auth check در Server Actions پیاده کنید.
- rate limiting برای actions بسازید.

## پیش‌نیازها
- جلسه ۳۶

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### CSRF در Server Actions
Next.js به‌صورت خودکار `Origin` header را check می‌کند — action از domain دیگر accept نمی‌شود. این CSRF protection داخلی است.

```ts
// در next.config.ts می‌توانید hostهای مجاز را اضافه کنید
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["myapp.com", "*.myapp.com"],
    },
  },
};
```

### Auth check
```ts
"use server";
import { auth } from "@/lib/auth";

export async function deletePost(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  if (session.user.role !== "admin") throw new Error("Forbidden");
  // proceed
}
```

### Input validation — همیشه
```ts
const result = PostSchema.safeParse(data);
if (!result.success) return { error: "Invalid input" };
```
هرگز به raw input اعتماد نکنید — همیشه validate کنید.

### Rate limiting
```ts
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string, limit = 10, window = 60000) {
  const now = Date.now();
  const requests = rateLimitMap.get(ip) || [];
  const recent = requests.filter(t => now - t < window);
  if (recent.length >= limit) return true;
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return false;
}
```

## کد جلسه
`src/` — Server Action با auth + validation + rate limit.

## جمع‌بندی
Server Actions امن هستند ولی auth و validation لازم است. فاز ۴ با styling تمام می‌شود.
