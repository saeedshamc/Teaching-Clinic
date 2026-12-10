# پاسخ تمرین‌ها — جلسه ۳۸

## آسان
۱. Scoped styles — class names یکتا، بدون تداخل global.
۲. نام یکتای scoped class — مثل `Card_button__abc123`.

## متوسط
۳. `styles.primary` و `styles.secondary` — در JSX combine می‌شوند.
۴. `--card-bg` در `.card` تعریف و `var(--card-bg)` استفاده.

## سخت
۵. `.card { composes: base; }` — card از base ارث می‌برد.
۶. `className={cn(styles.card, "p-4 shadow-lg")}` — هر دو با هم.
