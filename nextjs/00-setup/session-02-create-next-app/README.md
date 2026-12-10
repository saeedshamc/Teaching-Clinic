# جلسه ۲ — create-next-app و اولین پروژه

## اهداف یادگیری
- با `create-next-app` پروژه بسازید.
- گزینه‌های مختلف CLI را بشناسید.
- `npm run dev` را اجرا و Hot Reload را ببینید.
- ساختار اولیهٔ پروژه را تشریح کنید.

## پیش‌نیازها
- جلسه ۱ + Node.js LTS نصب‌شده

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### create-next-app چیست؟
یک اسکریپت رسمی برای scaffold کردن پروژهٔ Next.js با بهترین تنظیمات پیش‌فرض. بدون آن باید webpack، babel، tsconfig و صدها کانفیگ را دستی تنظیم کنید.

### اجرا
```bash
npx create-next-app@latest my-app
```

سپس ویزارد می‌پرسد:
- **TypeScript?** — بله (توصیه می‌شود)
- **ESLint?** — بله
- **Tailwind CSS?** — بله (در فاز ۴ عمیق می‌شود)
- **`src/` directory?** — بله
- **App Router?** — بله (مهم!)
- **Turbopack?** — بله برای dev

یا یک‌خطی بدون ویزارد:
```bash
npx create-next-app@latest my-app --typescript --eslint --app --src-dir --tailwind --turbopack
```

### اجرای پروژه
```bash
cd my-app
npm run dev
# → http://localhost:3000
```

### ساختار پروژهٔ تولیدشده
```
my-app/
├── src/
│   ├── app/
│   │   ├── layout.tsx      # root layout — همه صفحات داخلش
│   │   ├── page.tsx        # صفحهٔ اصلی (/)
│   │   └── globals.css
│   └── components/         # کامپوننت‌های مشترک
├── public/                 # فایل‌های استاتیک
├── package.json
├── tsconfig.json
├── next.config.ts
└── .gitignore
```

### فایل‌های کلیدی
- `layout.tsx` — باید `<html>` و `<body>` را return کند؛ همهٔ صفحات از آن ارث‌بری می‌کنند
- `page.tsx` — UI یک route؛ نام فایل = نام route
- `next.config.ts` — تنظیمات Next.js
- `globals.css` — استایل‌های سراسری

### Hot Reload و DevTools
- با ذخیرهٔ فایل، صفحه بدون reload به‌روز می‌شود
- Error Overlay: خطاها با stack trace دقیق و لینک به فایل نشان داده می‌شوند
- `next dev` با Turbopack سریع‌تر است (پیش‌فرض در Next 15)

## خطاهای رایج
1. انتخاب Pages Router در ویزارد — این دوره App Router می‌خواهد.
2. `npm run dev` روی پورت اشغالی — Next خودکار 3001 را امتحان می‌کند.
3. نداشتن Node LTS — Next 15 به Node 18.18+ نیاز دارد.

## کد جلسه
`src/` — ساختار یک پروژهٔ create-next-app با چند صفحهٔ نمونه.

## جمع‌بندی
پروژه ساخته شد و dev server کار می‌کند. جلسهٔ بعد Git و تنظیمات محیط را کامل می‌کنیم.
