# پاسخ تمرین‌ها — جلسه ۶۸

## آسان
۱. resize، WebP/AVIF، lazy loading، جلوگیری از CLS.
۲. متن با fallback font نمایش داده می‌شود و بعد فونت اصلی جایگزین می‌شود.

## متوسط
۳. `images: { remotePatterns: [{ hostname: "..." }] }`.
۴. `weight: "variable"` یا array وزن‌ها.

## سخت
۵. `loader: ({src, width}) => \`https://cdn.com/${src}?w=${width}\``.
۶. `preload: true` + `subsets` محدود + variable font.
