# جلسه ۹ — اکوسیستم React و npm

## اهداف یادگیری
- پکیج‌های کلیدی React را بشناسید (react-router, react-hook-form, zustand...)
- npm/npx/pnpm را به‌درستی استفاده کنید.
- package.json و dependency types را بفهمید.
- Bundle size و tree-shaking را در حد مفهوم بشناسید.

## پیش‌نیازها
- جلسه ۳ (Git/npm)

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### پکیج‌های مهم اکوسیستم
| پکیج | کاربرد | فاز |
|---|---|---|
| `next` | فریم‌ورک اصلی | همه |
| `react` / `react-dom` | UI library | همه |
| `tailwindcss` | استایل utility-first | ۴ |
| `react-hook-form` | فرم‌ها | ۵ |
| `zustand` | state management | ۵ |
| `@tanstack/react-query` | server state | ۵ |
| `zod` | validation | ۴–۵ |
| `next-auth` / `@auth/core` | احراز هویت | ۶ |
| `next-intl` | i18n | ۷ |
| `vitest` / `jest` | تست | ۷ |
| `@playwright/test` | E2E | ۷ |

### npm vs npx vs pnpm
```bash
npm install react          # install as dependency
npm install -D vitest      # devDependency
npx create-next-app app    # run package without install
pnpm add react             # alternative (faster, disk-efficient)
```

### dependencies vs devDependencies
- `dependencies` — در production runtime لازم (next, react, zod)
- `devDependencies` — فقط برای build/test (typescript, eslint, vitest)

### Lock file
`package-lock.json` (npm) یا `pnpm-lock.yaml` — دقیقاً چه نسخه‌هایی نصب شده. **همیشه کامیت شود** تا buildهای تکرارپذیر داشته باشید.

### Bundle و Tree-shaking
- Next.js با Turbopack/Webpack کد را bundle می‌کند
- فقط importهای استفاده‌شده وارد bundle می‌شوند (tree-shaking)
- `import { useState } from "react"` بهتر از `import * as React` است

## کد جلسه
`src/` — نمونه `package.json` با dependencies/devDependencies صحیح.

## جمع‌بندی
فاز ۱ کامل شد — محیط و پیش‌نیازها آماده است. فاز ۲ با مبانی Next.js شروع می‌شود.
