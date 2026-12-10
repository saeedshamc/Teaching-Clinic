# پاسخ تمرین‌ها — جلسه ۲۴

## آسان
۱. SSG در build time؛ SSR در هر request.
۲. ISR interval — صفحه static می‌ماند ولی هر X ثانیه revalidate می‌شود.

## متوسط
۳. SSG یا ISR — محتوا کم‌تغییر، SEO مهم، سرعت بالا.
۴. صفحه را همیشه dynamic render می‌کند — حتی اگر static می‌توانست باشد.

## سخت
۵. `revalidatePath("/posts")` — آن path را بلافاصله revalidate می‌کند (on-demand ISR).
۶. وقتی data very dynamic است، کاربر-specific است، یا SEO مهم نیست — ولی برای initial load SSR بهتر است.
