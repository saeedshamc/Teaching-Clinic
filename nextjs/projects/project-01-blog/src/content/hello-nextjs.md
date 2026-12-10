---
title: "آشنایی با Next.js 15"
date: "2025-01-15"
category: "آموزش"
tags: ["nextjs", "react", "app-router"]
excerpt: "چرا Next.js برای پروژه‌های مدرن انتخاب اول است؟"
---

## چرا Next.js؟

Next.js مشکلات اصلی React را حل می‌کند: رندر سمت سرور، routing مبتنی بر فایل، و بهینه‌سازی خودکار.

## App Router

با App Router می‌توانید از Server Components استفاده کنید تا داده‌ها را مستقیماً در سرور fetch کنید.

```tsx
export default async function Page() {
  const data = await fetch("https://api.example.com/posts");
  return <div>{/* ... */}</div>;
}
```

## Server vs Client Components

- **Server Components**: پیش‌فرض — روی سرور اجرا می‌شوند، SEO عالی
- **Client Components**: با `"use client"` — برای interactivity

## جمع‌بندی

Next.js 15 با React 19 ترکیب قدرتمندی برای ساخت اپلیکیشن‌های production-ready است.
