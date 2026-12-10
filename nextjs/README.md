# دورهٔ کامل Next.js — ۱۰۰ جلسه

دوره‌ای عملی و پروژه‌محور برای ساخت اپلیکیشن‌های وب production-ready با Next.js، از نصب Node.js تا استقرار، امنیت و پروژه‌های نهایی. پوشش کامل هر دو روتر: **App Router (مدرن)** و **Pages Router (Legacy)**.

- **نسخهٔ هدف:** Next.js 15 · React 19 · TypeScript · Node.js 20+
- **ساختار هر جلسه:** `README.md` (طرح درس) + `src/` (پروژهٔ اجراشونده) + `exercises/` + `solutions/` + `project/`
- **وضعیت:** ✅ کامل شد — هر ۱۰۰ جلسه انجام، بررسی و کامیت شده (پیشرفت در `PROGRESS.md`)

## فازها

| فاز | پوشه | جلسات | موضوع |
|---|---|---|---|
| ۱ | `00-setup` + `01-js-ts-react-prerequisites` | ۱–۹ | راه‌اندازی محیط، JS/TS/React |
| ۲ | `02-nextjs-fundamentals` + `03-routing-advanced` | ۱۰–۲۲ | مبانی Next.js، App Router، Routing پیشرفته |
| ۳ | `04-rendering-data-fetching` | ۲۳–۳۰ | Server/Client Components، SSR/SSG/ISR، Caching |
| ۴ | `05-server-actions-api` + `06-styling-ui` | ۳۱–۴۳ | Server Actions، Route Handlers، استایل و UI |
| ۵ | `07-state-forms-client-libs` + `08-data-databases` | ۴۴–۵۶ | State، فرم، Query، دیتابیس، ORM، API بیرونی |
| ۶ | `09-authentication-authorization` + `10-seo-performance` | ۵۷–۷۰ | احراز هویت، SEO، Core Web Vitals، Performance |
| ۷ | `11-i18n` + `12-testing` + `13-integrations` | ۷۱–۸۳ | چندزبانه، تست، آپلود/ایمیل/پرداخت/CMS |
| ۸ | `14-deployment-devops` + `15-legacy-pages-router` | ۸۴–۹۴ | Vercel، Docker، CI/CD، Pages Router و مهاجرت |
| ۹ | `16-security` | ۹۵–۹۷ | CSRF/XSS/CSP، Headerها، Secrets، Server Actions |
| ۱۰ | `99-capstone-projects` | ۹۸–۱۰۰ | فروشگاه، پنل مدیریت، سایت چندزبانهٔ سئو |

## فهرست کامل جلسات

### فاز ۱ — Setup و پیش‌نیازها (۱–۹)
1. Next.js چیست و چه مشکلی را حل می‌کند
2. create-next-app و اولین پروژه
3. Git، VS Code و تنظیمات محیط توسعه
4. JavaScript مدرن (ES2020+)
5. Async/Await و Promises
6. TypeScript مبانی
7. کامپوننت‌ها و Props در React
8. هوک‌ها: useState، useEffect و friends
9. اکوسیستم React و npm (مبانی)

### فاز ۲ — مبانی Next.js و Routing (۱۰–۲۲)
10. App Router مبانی
11. ساختار پروژه
12. File-based Routing
13. Layoutها
14. Link و Navigation
15. Metadata پایه
16. DevTools و Error Overlay
17. Dynamic Routes
18. Route Groups
19. Parallel و Intercepting Routes
20. Middleware / Proxy
21. Redirect و Rewrite
22. loading، error و not-found

### فاز ۳ — Rendering و Data Fetching (۲۳–۳۰)
23. Server و Client Components
24. SSR، SSG، ISR و CSR
25. Streaming و Suspense
26. Caching و Revalidation
27. الگوهای Fetching در Server Components
28. Dynamic APIs و request-time rendering
29. Partial Prerendering (PPR)
30. Capstone: Rendering و Data Fetching

### فاز ۴ — Server Actions، API و UI (۳۱–۴۳)
31. Server Actions مقدمه
32. فرم‌ها با Server Actions
33. اعتبارسنجی با Zod
34. Mutations و به‌روزرسانی داده
35. Route Handlers مقدمه
36. الگوهای Route Handler (REST)
37. امنیت Server Actions
38. CSS Modules
39. Tailwind CSS در Next.js
40. shadcn/ui
41. فونت‌ها و next/image
42. Dark Mode
43. RTL و رابط فارسی

### فاز ۵ — State، فرم و دیتابیس (۴۴–۵۶)
44. React Context
45. Zustand
46. React Hook Form
47. TanStack Query
48. الگوهای Client Data
49. SQLite راه‌اندازی
50. PostgreSQL
51. Prisma
52. Drizzle ORM
53. Migrationها
54. رابطه‌های دیتابیس
55. اتصال به API بیرونی (مثل Django REST)
56. Capstone: لایهٔ داده

### فاز ۶ — احراز هویت و SEO/Performance (۵۷–۷۰)
57. Auth.js مقدمه
58. احراز هویت با Credentials
59. OAuth Providers
60. JWT و Session
61. محافظت با Middleware
62. RBAC و نقش‌ها
63. Capstone: احراز هویت
64. Metadata API
65. sitemap و robots
66. Structured Data (JSON-LD)
67. Core Web Vitals
68. بهینه‌سازی تصویر و فونت
69. Bundle Analysis
70. استراتژی Cache

### فاز ۷ — i18n، تست و Integrations (۷۱–۸۳)
71. مفاهیم i18n
72. next-intl
73. مسیریابی زبان‌ها (Locale Routing)
74. RTL و hreflang
75. Vitest/Jest
76. React Testing Library
77. Playwright (E2E)
78. Mocking و API testing
79. Capstone: Testing
80. آپلود فایل
81. ارسال ایمیل
82. پرداخت (Stripe)
83. Headless CMS و WebSocket/Real-time

### فاز ۸ — Deployment و Pages Router (۸۴–۹۴)
84. استقرار روی Vercel
85. Docker و خروجی standalone
86. VPS و Nginx
87. CI/CD با GitHub Actions
88. Environment Variables
89. Monitoring و Logging
90. Pages Router مقدمه
91. getServerSideProps و getStaticProps
92. API Routes در Pages Router
93. _app و _document
94. مهاجرت از Pages به App Router

### فاز ۹ — امنیت (۹۵–۹۷)
95. CSRF، XSS و CSP
96. Security Headers و مدیریت Secretها
97. امنیت Server Actions (عمیق)

### فاز ۱۰ — پروژه‌های نهایی (۹۸–۱۰۰)
98. Capstone: فروشگاه آنلاین
99. Capstone: پنل مدیریت با احراز هویت
100. Capstone: سایت چندزبانهٔ سئو‌محور

## نکات
- در جلسه‌های مربوط به روش‌های قدیمی (مثل `getServerSideProps`، `next/router`، `next/head`)، بخش «Legacy» با توضیح جایگزین مدرن آمده است.
- در `legacy-reference/`، ۱۶ جلسهٔ مفهومی قدیمی دوره (README-only) برای مرجع نگه‌داری شده‌اند.
- پیش‌نیاز: آشنایی مقدماتی با React (دورهٔ `Reactjs/` در همین ریپو).
