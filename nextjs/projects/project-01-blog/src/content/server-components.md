---
title: "Server Components در عمل"
date: "2025-02-01"
category: "آموزش"
tags: ["server-components", "performance"]
excerpt: "چطور از Server Components برای بهبود performance استفاده کنیم؟"
---

## Server Components

Server Components روی سرور اجرا می‌شوند و HTML نهایی را می‌سازند. مزایا:

- Bundle size کمتر
- دسترسی مستقیم به DB و فایل‌ها
- SEO بهتر
- امنیت بیشتر (secrets در server می‌مانند)

## الگوی Data Fetching

```tsx
async function getData() {
  const res = await fetch(url, { next: { revalidate: 60 } });
  return res.json();
}
```

## Client Components

فقط برای interactivity لازم است — state، event handler، hooks.

## الگوی Composition

```tsx
// Server Component
export default async function Page() {
  const data = await getData();
  return <ClientChart data={data} />; // Client Component
}
```
