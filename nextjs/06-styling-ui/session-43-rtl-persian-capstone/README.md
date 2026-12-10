# جلسه ۴۳ — RTL و فارسی + مرور فاز ۴

## اهداف یادگیری
- `dir="rtl"` و `lang="fa"` را تنظیم کنید.
- اعداد و تاریخ شمسی را نمایش دهید.
- فاز ۴ (Server Actions + Styling) را مرور کنید.

## پیش‌نیازها
- جلسه ۴۲

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### RTL در Next.js
```tsx
<html lang="fa" dir="rtl">
```
- Tailwind: `ms-`/`me-`/`ps-`/`pe-`/`start-`/`end-` خودکار flip می‌شوند
- `text-right` → در RTL باید `text-start` استفاده شود

### اعداد فارسی
```ts
const faNumber = new Intl.NumberFormat("fa-IR").format(12345); // ۱۲٬۳۴۵
```

### تاریخ شمسی
```ts
const faDate = new Intl.DateTimeFormat("fa-IR", { dateStyle: "full" }).format(new Date());
```

### مرور فاز ۴
- Server Actions برای mutations
- فرم‌ها با `useActionState` و Zod
- Route Handlers برای REST API
- امنیت: CSRF protection، revalidation
- Styling: CSS Modules، Tailwind، shadcn/ui، فونت، image، dark mode، RTL

## کد جلسه
`src/` — صفحه فارسی با RTL، اعداد و تاریخ شمسی.

## جمع‌بندی
فاز ۴ کامل شد. فاز ۵: State، Forms و Data/Databases.
