# تمرین‌های جلسه ۹۸ — پکیج http عمیق

## آسان
1. متد `patch` به `ApiClient` اضافه کنید.
2. متد `head` اضافه کنید که فقط statusCode را برگرداند.

## متوسط
3. به `ApiClient` پشتیبانی از token اضافه کنید: در constructor یک `String? token` بگیرید و در `_jsonHeaders` هدر `Authorization: Bearer $token` را فقط وقتی token غیر null است بگذارید.
4. یک `fetchUserPosts(int userId)` بنویسید که با query parameter `userId` پست‌ها را بگیرد و به `List<Map>` برگرداند.

## سخت
5. `_ensureOk` را طوری تغییر دهید که بدنهٔ خطا را هم به `ApiException` بدهد و یک getter `message` برای پیام کاربرپسند بسازد.
6. `ApiClient` را generic کنید: `get<T>` که body را با یک decoder کاربر (`T Function(Map) decoder`) به مدل تبدیل کند.
