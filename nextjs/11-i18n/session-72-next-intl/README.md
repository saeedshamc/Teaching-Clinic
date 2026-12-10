# جلسه ۷۲ — next-intl

## اهداف یادگیری
- next-intl را نصب و تنظیم کنید.
- `useTranslations` را در Client Component استفاده کنید.
- locale routing را با middleware پیاده کنید.

## پیش‌نیازها
- جلسه ۷۱

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### نصب
```bash
npm install next-intl
```

### next-intl.config.ts
```ts
export default {
  locales: ["en", "fa"],
  defaultLocale: "en",
};
```

### استفاده در Server Component
```tsx
import { getTranslations } from "next-intl/server";
const t = await getTranslations("home");
return <h1>{t("title")}</h1>;
```

### در Client Component
```tsx
"use client";
import { useTranslations } from "next-intl";
const t = useTranslations("home");
return <h1>{t("title")}</h1>;
```

### middleware برای locale
```ts
// middleware.ts
import createMiddleware from "next-intl/middleware";
export default createMiddleware({ locales: ["en", "fa"], defaultLocale: "en" });
```

## کد جلسه
`src/` — next-intl setup.

## جمع‌بندی
next-intl = i18n کامل برای App Router. جلسهٔ بعد Routing و RTL.
