# تمرین‌های جلسه ۱۰۵ — شبکه متفرقه

## آسان
1. به WebSocket client یک دکمهٔ «قطع اتصال» اضافه کنید که `sink.close()` را صدا بزند.
2. پیام‌های JSON بفرستید: `{"type":"ping"}` و پاسخ سرور را parse کنید.

## متوسط
3. یک `FileUploader` با Dio بنویسید که `MultipartFile.fromBytes` را برای فایل در حافظه استفاده کند و progress را نشان دهد.
4. `dio.download` را با `Options(receiveTimeout:)` و `deleteOnError: true` امتحان کنید.

## سخت
5. یک GraphQL client ساده بنویسید که `query` و `variables` را به endpoint `/graphql` بفرستد و `errors` را هندل کند.
6. یک `ReconnectableWebSocket` بنویسید که با exponential backoff خودکار reconnect کند و پیام‌های از دست‌رفته را queue کند.
