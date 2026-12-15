# پروژهٔ ۰۶ — مسیر وب با پارامتر

این ابزار مسیرهای وب را به regex تبدیل می‌کند: بخش ثابت، پارامتر اجباری
`:id`، پارامتر اختیاری `:month?` و wildcard `*path`. `Router` اولین مسیر
مطابق را برمی‌گرداند و پارامترها را با `decode` آماده می‌کند.

| بخش مسیر | regex | کار |
|---|---|---|
| `users` | `users` (با escape) | تطابق ثابت |
| `:id` | `([^/]+)` | یک بخش، اجباری |
| `:month?` | `(?:/([^/]+))?` | یک بخش، اختیاری |
| `*path` | `/(.*)` | صفر یا چند بخش |

```text
^/posts/([^/]+)(?:/([^/]+))?$      /posts/:year/:month?
^/files/(.*)$                      /files/*path
```

## خروجی واقعی JavaScript

```text
/users/42 → user 42 {"id":"42"}
/users/ali%20reza → user ali reza {"id":"ali reza"}
/files/a/b/c.txt → file a/b/c.txt {"path":"a/b/c.txt"}
/posts/2024 → posts 2024 all {"year":"2024"}
/posts/2024/05 → posts 2024 05 {"year":"2024","month":"05"}
/users/42/extra → 404
/nope → 404
error → duplicate param: id
```

## خروجی واقعی پایتون

```text
/users/42 → user 42 {'id': '42'}
/users/ali%20reza → user ali reza {'id': 'ali reza'}
/files/a/b/c.txt → file a/b/c.txt {'path': 'a/b/c.txt'}
/posts/2024 → posts 2024 all {'year': '2024'}
/posts/2024/05 → posts 2024 05 {'year': '2024', 'month': '05'}
/users/42/extra → 404
/nope → 404
error → duplicate param: id
```

## یافته‌ها

**۱) anchor `$` لازم است.** بدون `$`، مسیر `/users/:id` مسیر `/users/42/extra`
را هم می‌گرفت. با `$` جواب `404` بود.

**۲) `[^/]+` مرز بخش را نگه می‌دارد.** پارامتر `/users/a/b` را نیمه‌کاره
نگرفت؛ `null` برگشت. `.*` در wildcard عمداً `/` را هم می‌گیرد.

**۳) اختیاری با گروه بی‌نام.** `(?:/([^/]+))?` یک گروه می‌سازد و در نبود
بخش، مقدار `undefined` (JS) یا `None` (پایتون) است. کد کلید غایب را از
`params` حذف کرد تا خروجی دو زبان یکی باشد.

**۴) نقطه در مسیر ثابت escape می‌شود.** `/v1.0` مسیر `/v1x0` را نگرفت.

**۵) نام تکراری پیش از ساخت regex خطا می‌دهد.** `/items/:id/:id` با پیام
`duplicate param: id` رد شد. اگر چک نمی‌شد، regex ساخته می‌شد ولی گروه‌ها
یکی می‌شدند.

**۶) مسیر ریشه یک حالت خاص است.** برای `/` الگوی `^$` هیچ‌چیز را نمی‌گرفت،
چون مسیر همیشه یک اسلش دارد. الگوی `^/$` گذاشته شد.

**۷) ترتیب مسیرها مهم است.** `Router` اولین تطابق را برمی‌گرداند؛ در تست،
`/users/:id` پیش از `/users/me` ثبت شد و `/users/me` را با `id=me` گرفت.

**۸) کدگذاری خراب خطا نمی‌دهد.** `decodeURIComponent('100%')` خطای `URIError`
می‌دهد؛ کد آن را می‌گیرد و متن خام را برمی‌گرداند. در پایتون `unquote` خطا
نمی‌دهد.

## اجرا

```bash
node --test            # 17
py -3 -m pytest -q     # 16
node router.js
py -3 router.py
```
