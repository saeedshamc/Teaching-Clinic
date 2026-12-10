# جلسه ۲۱ — Redirect و Rewrite

## اهداف یادگیری
- `redirect()` و `permanentRedirect()` در Server Components را استفاده کنید.
- `redirects()` و `rewrites()` در next.config.ts را تنظیم کنید.
- تفاوت temporary و permanent redirect را بفهمید.
- SEO implications را بشناسید.

## پیش‌نیازها
- جلسه ۲۰

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### redirect() در کد
```tsx
import { redirect, permanentRedirect } from "next/navigation";

// temporary — 307
redirect("/new-page");

// permanent — 308
permanentRedirect("/new-page");
```
در Server Component، Route Handler و Server Action کار می‌کند.

### next.config.ts — redirects
```ts
const nextConfig = {
  async redirects() {
    return [
      { source: "/old-blog/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/home", destination: "/", permanent: false },
    ];
  },
};
```

### rewrites — URL مخفی
```ts
async rewrites() {
  return [
    // /api-proxy/* → https://api.example.com/*
    { source: "/api-proxy/:path*", destination: "https://api.example.com/:path*" },
  ];
}
```
URL کاربر `/api-proxy/users` است ولی محتوای `api.example.com/users` می‌آید — proxy پنهان.

### 301 vs 302 vs 307 vs 308
- `permanent: true` → 308 (method حفظ می‌شود)
- `permanent: false` → 307
- قدیمی‌ها: 301/302 (در Pages Router)

### کجا استفاده می‌شود؟
- تغییر ساختار URL (SEO)
- A/B testing (rewrite به variant)
- proxy به backend
- جابه‌جایی صفحات بعد از redesign

## کد جلسه
`src/` — redirects در config + code.

## جمع‌بندی
Redirect برای تغییر آدرس؛ Rewrite برای محتوای پنهان. جلسهٔ بعد loading/error/not-found.
