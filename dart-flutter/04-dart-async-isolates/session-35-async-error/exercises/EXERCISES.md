# تمرین‌های جلسه ۳۵ — مدیریت خطای Async

## آسان
1. `Future` با `try/catch` و `await`.
2. `.catchError` روی Future.

## متوسط
3. `Future.wait` با یک fail → همه fail می‌شوند.
4. `Stream.listen` با `onError` و `cancelOnError: false`.

## سخت
5. `runZonedGuarded` برای global error handling.
6. Retry logic: function که ۳ بار retry کند قبل از throw.
