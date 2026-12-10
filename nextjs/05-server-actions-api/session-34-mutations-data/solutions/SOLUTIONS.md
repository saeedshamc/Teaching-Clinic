# پاسخ تمرین‌ها — جلسه ۳۴

## آسان
۱. path = یک URL خاص؛ tag = همهٔ fetchهای با آن tag.
۲. state را optimistic update می‌کند — فوری نمایش می‌دهد تا server confirm کند.

## متوسط
۳. `updatePost(id, formData)` در actions + form با hidden `id`.
۴. در `PostManager` — `setPosts(posts.filter(...))` قبل از `await deletePost`.

## سخت
۵. اگر action fail شود، React optimistic state را به state قبلی برمی‌گرداند — خودکار rollback.
۶. چون action async است — `isPending` را manage می‌کند تا UI responsive بماند.
