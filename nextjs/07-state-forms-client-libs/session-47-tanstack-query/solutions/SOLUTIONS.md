# پاسخ تمرین‌ها — جلسه ۴۷

## آسان
۱. fetch داده با caching، loading و error states خودکار.
۲. کلید شناسایی query — برای caching و invalidation.

## متوسط
۳. `useMutation({mutationFn: createUser, onSuccess: invalidate})`.
۴. queryKey را invalid می‌کند تا دوباره fetch شود.

## سخت
۵. `useInfiniteQuery` با `getNextPageParam`.
۶. UI را قبل از پاسخ سرور به‌روز می‌کند و در صورت خطا rollback می‌کند.
