# جلسه ۱۰۰ — Capstone نهایی: سایت چندزبانهٔ سئو‌محور

## اهداف یادگیری
- یک سایت کامل بسازید: i18n + SEO + CMS + performance + deployment.
- همهٔ مهارت‌های دوره را در یک پروژه ترکیب کنید.

## پیش‌نیازها
- همهٔ جلسات دوره

## مدت زمان پیشنهادی
۳ ساعت

## صورت پروژه
سایت محتوایی چندزبانه با:
- fa/en با next-intl و `[locale]` routing
- RTL برای فارسی
- metadata، sitemap، robots، JSON-LD
- مقالات از CMS یا DB با ISR
- بهینه‌سازی Core Web Vitals
- deployment روی Vercel

## ساختار پیشنهادی
```
app/
├── [locale]/
│   ├── layout.tsx      # dir=rtl برای fa
│   ├── page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   └── about/
├── sitemap.ts
├── robots.ts
└── api/
messages/
├── fa.json
└── en.json
```

## کد جلسه
`src/` — نمونهٔ ساختاریافتهٔ سایت نهایی.

## این پایان دوره است 🎓
هر ۱۰۰ جلسه کامل شد. تبریک!
