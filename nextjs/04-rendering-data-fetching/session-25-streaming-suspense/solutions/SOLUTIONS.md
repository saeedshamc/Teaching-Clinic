# پاسخ تمرین‌ها — جلسه ۲۵

## آسان
۱. مرز برای async content — تا آماده شود fallback نشان می‌دهد.
۲. loading.tsx خودکار برای کل route؛ Suspense دستی برای component-specific.

## متوسط
۳. هر کدام جداگانه — سریع‌ترین زودتر.
۴. `<div className="skeleton animate-pulse" />` با CSS.

## سخت
۵. چون HTML اولیه شامل shell + fallback است — crawler محتوای اصلی را می‌بیند حتی اگر slow.
۶. `use(promise)` در Client Component — مثل await ولی برای promises/promise-based hooks.
