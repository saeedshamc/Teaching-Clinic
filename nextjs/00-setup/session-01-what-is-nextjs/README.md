# جلسه ۱ — Next.js چیست و چه مشکلی را حل می‌کند

## اهداف یادگیری
- تفاوت React (SPA) و Next.js (Full-stack Framework) را توضیح دهید.
- مشکل SEO، performance و routing در SPA را بشناسید.
- بدانید Next.js روی چه چیزهایی ساخته شده (React + Node.js + SWC).
- برای نصب آماده شوید.

## پیش‌نیازها
- آشنایی با HTML/CSS و JavaScript پایه
- آشنایی مقدماتی با React (دورهٔ `Reactjs/` در همین ریپو)

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### React تنها چه می‌کند؟
React یک **کتابخانه** برای ساخت UI است. شما با آن کامپوننت می‌سازید، state مدیریت می‌کنید و DOM را به‌روز می‌کنید. اما React به‌تنهایی:
- سرور ندارد (SSR نمی‌کند)
- روتینگ فایل‌محور ندارد (React Router دستی است)
- API route ندارد
- SEO ضعیف است چون HTML اولیه تقریباً خالی است

### Next.js چیست؟
Next.js یک **فریم‌ورک** روی React است که این کمبودها را پر می‌کند:

| قابلیت | React تنها | Next.js |
|---|---|---|
| روتینگ | React Router (دستی) | فایل‌محور خودکار |
| SSR/SSG | نیاز به تنظیمات پیچیده | داخلی و خودکار |
| API | سرور جداگانه لازم | Route Handlers داخلی |
| SEO | ضعیف (CSR) | قوی (SSR/SSG) |
| Image/Font | دستی | بهینه‌سازی داخلی |
| Build | Vite/Webpack دستی | `next build` کامل |

### معماری Next.js
```
Browser → Next.js Server → React Components → HTML
                ↓
         Node.js Runtime (API, SSR, Actions)
```

### دو روتر
- **App Router** (مدرن، از Next 13): پوشهٔ `app/`، Server Components پیش‌فرض، Layoutهای تودرتو، Streaming
- **Pages Router** (قدیمی): پوشهٔ `pages/`، `getServerSideProps`، هنوز پشتیبانی می‌شود ولی برای پروژه‌های جدید App Router توصیه می‌شود

این دوره App Router را محور اصلی قرار می‌دهد و Pages Router را در فاز ۸ به‌عنوان Legacy آموزش می‌دهد.

## خطاهای رایج
1. فکر کردن Next.js جایگزین React است — نه، روی React ساخته شده.
2. استفاده از Pages Router برای پروژهٔ جدید — App Router را یاد بگیرید.
3. انتظار CSR خالص — Server Components رفتار متفاوتی دارند.

## کد جلسه
`src/` — یک مینی‌پروژهٔ Next.js که تفاوت CSR و SSR را نشان می‌دهد.

## جمع‌بندی
Next.js = React + سرور + روتینگ + بهینه‌سازی. جلسهٔ بعد اولین پروژه را با `create-next-app` می‌سازیم.
