---
title: "Server Components در عمل"
date: "2025-02-01"
excerpt: "چطور از Server Components برای بهبود performance استفاده کنیم؟"
---

## Server Components

Server Components روی سرور اجرا می‌شوند و HTML نهایی را می‌سازند. مزایا:

- Bundle size کمتر
- دسترسی مستقیم به DB و فایل‌ها
- SEO بهتر

## الگوی Data Fetching

```tsx
async function getData() {
  const res = await fetch(url, { next: { revalidate: 60 } });
  return res.json();
}
```

## Client Components

فقط برای interactivity لازم است — state، event handler، hooks.
