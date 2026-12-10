# جلسه ۹۸ — Capstone: فروشگاه آنلاین (E-commerce)

## اهداف یادگیری
- همهٔ مهارت‌ها را در یک پروژهٔ کامل ترکیب کنید.
- Server Components + Server Actions + Prisma + Auth + i18n را با هم بسازید.

## پیش‌نیازها
- همهٔ فازهای قبلی

## مدت زمان پیشنهادی
۲ ساعت

## صورت پروژه
یک فروشگاه ساده با:
- لیست محصولات (SSR + ISR)
- صفحهٔ محصول (dynamic route)
- سبد خرید با Zustand (client)
- checkout با Server Action + Zod
- احراز هویت ساده (session-based)
- فارسی + انگلیسی (next-intl)

## ساختار پیشنهادی
```
app/
├── [locale]/
│   ├── layout.tsx
│   ├── page.tsx          # محصولات
│   ├── product/[id]/     # جزئیات محصول
│   └── checkout/         # سبد + فرم
├── api/
└── actions.ts            # createOrder
```

## کد جلسه
`src/` — نمونهٔ ساختاریافتهٔ فروشگاه.

## نکات حرفه‌ای
- محصولات را با `revalidate` cache کنید
- سبد خرید فقط در client (Zustand)
- سفارش را با transaction در DB ذخیره کنید
- تصاویر با next/image + remotePatterns
