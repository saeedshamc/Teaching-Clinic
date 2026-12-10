# پاسخ تمرین‌ها — جلسه ۲۹

## آسان
۱. ترکیب static shell + dynamic holes — بهترین هر دو.
۲. layout/header/footer/sidebar = static؛ user data/widgets = dynamic.

## متوسط
۳. `experimental: { ppr: "incremental" }` در next.config.
۴. برای dynamic parts — تا fallback نشان داده شود و بعد stream شود.

## سخت
۵. ISR کل صفحه را revalidate می‌کند؛ PPR فقط dynamic parts را — static parts همیشه cached.
۶. SSR کل صفحه را dynamic render می‌کند؛ PPR static shell را prerender می‌کند — سریع‌تر.
