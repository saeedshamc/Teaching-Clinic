# پاسخ تمرین‌ها — جلسه ۷۳

## آسان
۱. URL را با locale prefix می‌کند — `/en/...` یا `/fa/...`.
۲. `dir={locale === "fa" ? "rtl" : "ltr"}` در layout.

## متوسط
۳. `<Link href={\`/${locale}/about\`}>` یا `useRouter().replace`.
۴. `alternates: { languages: { en: "/en", fa: "/fa" } }`.

## سخت
۵. `generateStaticParams` با locales array.
۶. `localeDetection: true` در next-intl middleware.
