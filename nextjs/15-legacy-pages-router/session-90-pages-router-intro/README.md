# جلسه ۹۰ — Pages Router (Legacy)

## اهداف یادگیری
- Pages Router را بشناسید و تفاوتش با App Router را بفهمید.
- ساختار `pages/` را بسازید.
- چرا App Router جایگزین شده را بدانید.

## پیش‌نیازها
- جلسه ۸۹

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### Pages Router چیست؟
روش قدیمی Next.js — فایل‌ها در `pages/` directory، هر فایل = یک route.

### ساختار
```
pages/
├── index.tsx        → /
├── about.tsx        → /about
├── posts/[id].tsx   → /posts/:id
└── api/users.ts     → /api/users
```

### تفاوت با App Router
| | Pages Router | App Router |
|---|---|---|
| directory | `pages/` | `app/` |
| components | همه client | server by default |
| data fetching | getServerSideProps | async components |
| layout | `_app.tsx` | `layout.tsx` |

### چرا منسوخ؟
- App Router کامل‌تر است: Server Components, streaming, parallel routes
- Vercel تمرکز روی App Router دارد
- Pages Router هنوز کار می‌کند ولی برای پروژه‌های جدید توصیه نمی‌شود

## کد جلسه
`src/` — مثال Pages Router.

## جمع‌بندی
Pages Router = legacy — برای نگه‌داری پروژه‌های قدیمی. جلسهٔ بعد getServerSideProps.
