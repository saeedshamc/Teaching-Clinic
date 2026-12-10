# جلسه ۱۱ — ساختار پروژه

## اهداف یادگیری
- ساختار کامل یک پروژهٔ Next.js 15 را بشناسید.
- `src/` در برابر root `app/` را انتخاب کنید.
- alias `@/` را برای import تمیز استفاده کنید.
- فایل‌های مخصوص (`page`, `layout`, `loading`, `error`...) را بشناسید.

## پیش‌نیازها
- جلسه ۱۰

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### ساختار کامل
```
my-app/
├── src/                        # (اختیاری ولی توصیه می‌شود)
│   ├── app/                    # App Router — همهٔ routeها
│   │   ├── layout.tsx          # root layout
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── (marketing)/        # route group — بدون اثر روی URL
│   │   ├── api/                # Route Handlers
│   │   └── [...slug]/          # catch-all
│   ├── components/             # کامپوننت‌های مشترک
│   ├── lib/                    # utilities, db, api clients
│   └── types/                  # TypeScript types
├── public/                     # فایل‌های استاتیک (عکس، font...)
├── next.config.ts
├── tsconfig.json               # paths: { "@/*": ["./src/*"] }
├── package.json
├── .env.local                  # secrets
├── .env.example
└── middleware.ts               # (اختیاری) در root یا src/
```

### Convention-based folders
- `app/` — routeها (الزامی)
- `components/` — کامپوننت‌های UI
- `lib/` — business logic، database، utils
- `public/` — static assets با URL مستقیم
- `types/` — shared types

### Alias `@/`
```json
// tsconfig.json
"paths": { "@/*": ["./src/*"] }
```
```tsx
import { Button } from "@/components/Button";  // تمیزتر از ../../components
```

### فایل‌های خاص app/
| فایل | کاربرد |
|---|---|
| `page.tsx` | UI route |
| `layout.tsx` | layout مشترک |
| `loading.tsx` | Suspense fallback |
| `error.tsx` | error boundary |
| `not-found.tsx` | 404 |
| `template.tsx` | مثل layout ولی re-mount می‌شود |
| `default.tsx` | برای parallel routes |

## کد جلسه
`src/` — ساختار کامل با چند فایل نمونه.

## جمع‌بندی
ساختار تمیز = نگهداری آسان. جلسهٔ بعد file-based routing عمیق.
