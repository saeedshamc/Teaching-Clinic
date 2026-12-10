# پاسخ تمرین‌ها — جلسه ۴۶

## آسان
۱. uncontrolled، performant، validation built-in — بدون re-render در هر keystroke.
۲. input را به form state متصل می‌کند.

## متوسط
۳. چند step با conditional render + `trigger` برای validation هر step.
۴. `watch("field")` برای مشاهده مقدار، `setValue("field", val)` برای تنظیم.

## سخت
۵. `z.string().refine(async (val) => await checkUnique(val))`.
۶. `handleSubmit` داده را به Server Action پاس می‌دهد.
