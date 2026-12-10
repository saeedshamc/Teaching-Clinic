# پروژه ۰۱ — وبلاگ Markdown (نسخهٔ پیشرفته)

وبلاگ کامل با Next.js 15 App Router: پست‌ها از Markdown خوانده می‌شوند، در buildtime با SSG رندر می‌شوند، دسته‌بندی و جستجو دارند، و sitemap تولید می‌کنند.

## اجرا
```bash
npm install
npm run dev
```

## ویژگی‌ها
- **SSG**: همهٔ پست‌ها در buildtime رندر می‌شوند (`generateStaticParams`)
- **Markdown**: gray-matter برای frontmatter + remark برای HTML
- **دسته‌بندی**: `/category/[cat]` با فیلتر
- **جستجو**: `/search?q=...` با query param
- **Related posts**: پست‌های مرتبط در انتهای هر مقاله
- **Reading time**: محاسبهٔ خودکار زمان مطالعه
- **Sitemap**: `/sitemap.xml` خودکار
- **Loading/Error/NotFound**: حالت‌های UI کامل

## ساختار
```
src/
├── app/
│   ├── page.tsx              # لیست پست‌ها + جستجو
│   ├── blog/[slug]/page.tsx  # صفحهٔ مقاله
│   ├── category/[cat]/       # دسته‌بندی
│   ├── search/page.tsx       # جستجو
│   ├── about/page.tsx        # درباره
│   ├── sitemap.ts            # sitemap.xml
│   ├── loading.tsx / error.tsx / not-found.tsx
│   └── globals.css
├── components/
│   └── SearchBox.tsx
├── content/                  # فایل‌های Markdown
└── lib/posts.ts
```
