# پروژه ۰۱ — وبلاگ Markdown (SSG)

وبلاگی که پست‌ها را از فایل‌های Markdown می‌خواند، با `generateStaticParams` در buildtime رندر می‌کند و از `next-mdx-remote` برای رندر استفاده می‌کند. الگوی کامل SSG + dynamic routes.

## اجرا
```bash
npm install
npm run dev
```

## ساختار
- `src/lib/posts.ts` — خواندن و parse پست‌ها
- `src/app/blog/[slug]/page.tsx` — صفحات استاتیک هر پست
- `src/content/` — فایل‌های Markdown
