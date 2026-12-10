# پاسخ تمرین‌ها — جلسه ۳۰

## آسان
۱. `/` و `/blog/[slug]` = SSG/ISR؛ `/dashboard` = SSR؛ `/search` = dynamic.
۲. چون comments کند هستند — جداگانه stream می‌شوند تا page سریع‌تر لود شود.

## متوسط
۳. `app/categories/[category]/page.tsx` با generateStaticParams برای categories.
۴. در Server Action بعد از publish: `revalidatePath("/blog/[slug]")` یا `revalidateTag("posts")`.

## سخت
۵. `/` و `/blog/[slug]` سریع‌ترین (static)؛ `/dashboard` کندتر (SSR)؛ `/search` dynamic.
۶. PPR برای dashboard — static shell + dynamic widgets.
