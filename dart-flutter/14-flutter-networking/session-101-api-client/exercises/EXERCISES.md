# تمرین‌های جلسه ۱۰۱ — API Client

## آسان
1. متد `patch` به `PostsApi` اضافه کنید که عنوان یک پست را به‌روزرسانی کند.
2. یک `CommentsApi` بسازید با متدهای `listByPost(int postId)` و `create(...)`.

## متوسط
3. `ApiClient` را طوری تغییر دهید که دو نمونه با baseUrl متفاوت بسازید (مثلاً `/api/v1` و `/api/v2`) و مطمئن شوید interceptorها جدا هستند.
4. یک `PaginatedApi<T>` جنریک بنویسید که `page` و `limit` را مدیریت کند و `PagedResult<T>` برگرداند.

## سخت
5. `ApiClient` را با interface `HttpTransport` abstract کنید تا در test بتوانید mock بگذارید — `DioTransport` و `FakeTransport` پیاده کنید.
6. یک `RequestDeduplicator` بنویسید که اگر دو request یکسان در حال اجراست، دومی به همان Future بپیوندد.
