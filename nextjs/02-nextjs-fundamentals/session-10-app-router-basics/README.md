# جلسه ۱۰ — App Router مبانی

## اهداف یادگیری
- تفاوت App Router و Pages Router را درک کنید.
- Server Components را به‌عنوان پیش‌فرض بشناسید.
- ساختار `app/` و فایل‌های خاص را یاد بگیرید.
- اولین صفحهٔ App Router را بسازید.

## پیش‌نیازها
- فاز ۱ کامل

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### App Router چیست؟
روتر فایل‌محور جدید Next.js (از نسخهٔ ۱۳). به‌جای `pages/` از پوشهٔ `app/` استفاده می‌کند و Server Components را پیش‌فرض می‌کند.

### Server Component پیش‌فرض
در App Router، همهٔ کامپوننت‌ها **Server Component** هستند مگر اینکه `"use client"` در بالای فایل بیاید.

| | Server Component | Client Component |
|---|---|---|
| اجرا | روی سرور | روی مرورگر |
| state/hooks | ❌ | ✅ |
| event handlers | ❌ | ✅ |
| دسترسی به DB/API | ✅ مستقیم | فقط از طریق fetch به API |
| حجم JS ارسالی | ۰ | بله |

### ساختار پایه
```
app/
├── layout.tsx     # root layout — اجباری، html/body
├── page.tsx       # صفحهٔ /
├── loading.tsx    # loading UI
├── error.tsx      # error boundary
└── not-found.tsx  # 404
```

### اولین صفحه
```tsx
// app/page.tsx
export default function Home() {
  return <h1>Hello Next.js</h1>;
}
```

### Nested routes
```
app/
├── page.tsx           → /
├── about/page.tsx     → /about
├── blog/page.tsx      → /blog
└── blog/[id]/page.tsx → /blog/123
```

## کد جلسه
`src/` — پروژهٔ App Router با چند route.

## جمع‌بندی
App Router با Server Components کار می‌کند. جلسهٔ بعد ساختار پروژه را عمیق می‌کنیم.
