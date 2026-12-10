---
title: "Caching در Next.js"
date: "2025-02-15"
category: "پیشرفته"
tags: ["caching", "performance", "revalidate"]
excerpt: "fetch caching، ISR و unstable_cache — هر سه را بشناسید."
---

## سه لایهٔ Caching

1. **Request Memoization**: خودکار — fetch های تکراری در یک request یک بار اجرا می‌شوند
2. **Data Cache**: `fetch` با `next: { revalidate }` — بین request ها
3. **Full Route Cache**: static rendering در buildtime

## ISR (Incremental Static Regeneration)

```tsx
export const revalidate = 3600; // هر ساعت revalidate
```

## unstable_cache

برای داده‌هایی که fetch نیستند:

```tsx
import { unstable_cache } from "next/cache";
const getCached = unstable_cache(async () => db.query(), ["key"], { revalidate: 60 });
```

## نکات

- `cookies()` و `headers()` صفحه را dynamic می‌کنند
- `force-dynamic` برای داده‌های real-time
