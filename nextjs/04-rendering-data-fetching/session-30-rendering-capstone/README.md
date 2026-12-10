# جلسه ۳۰ — Capstone: Rendering و Data Fetching

## اهداف یادگیری
- همهٔ مفاهیم فاز ۳ را در یک اپ واقعی ترکیب کنید.
- Server Components + Suspense + caching را با هم به کار ببرید.
- Rendering strategy مناسب برای هر بخش انتخاب کنید.
- Performance را با DevTools measure کنید.

## پیش‌نیازها
- جلسات ۲۳–۲۹

## مدت زمان پیشنهادی
۱۲۰ دقیقه

## صورت پروژه — Blog Dashboard

یک اپ blog با:
- `/` — لیست posts (SSG با ISR)
- `/blog/[slug]` — پست‌ها (SSG + generateStaticParams)
- `/dashboard` — user stats (SSR — personalized)
- `/search` — جستجو با searchParams (dynamic)
- Header static + comments dynamic (Suspense)

## معماری
```
app/
├── layout.tsx           # static shell
├── page.tsx             # SSG — لیست posts
├── blog/[slug]/page.tsx # SSG — posts
├── dashboard/page.tsx   # SSR — personalized
├── search/page.tsx      # dynamic — searchParams
└── components/
    ├── PostCard.tsx     # Server
    ├── CommentSection.tsx # Suspense
    └── SearchBar.tsx    # Client
```

## کد جلسه
`src/` — اپ کامل با همهٔ الگوها.

## جمع‌بندی
فاز ۳ کامل شد — Rendering و Data Fetching. فاز ۴ با Server Actions شروع می‌شود.
