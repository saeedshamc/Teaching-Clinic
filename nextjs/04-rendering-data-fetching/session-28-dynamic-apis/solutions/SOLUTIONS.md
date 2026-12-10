# پاسخ تمرین‌ها — جلسه ۲۸

## آسان
۱. cookies = readable/writable cookie store؛ headers = request headers.
۲. `searchParams: Promise<{ q?: string }>` — باید await شود.

## متوسط
۳. `const h = await headers(); h.get("x-forwarded-for")`.
۴. صریحاً صفحه را dynamic می‌کند — برای وقتی می‌خواهید dynamic باشد ولی API خاصی استفاده نمی‌کنید.

## سخت
۵. چون مقدار cookie در هر request متفاوت است — نمی‌توان static prerender کرد.
۶. `draftMode().enable()` برای preview unpublished content — معمولاً با CMS webhook.
