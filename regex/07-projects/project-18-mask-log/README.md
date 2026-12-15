# پروژهٔ ۱۸ — لاگ امن بدون دادهٔ حساس

این ابزار مقدار کلیدهای حساس را در خط لاگ پنهان می‌کند: `password`،
`token`، `secret`، `api_key`، `authorization`، `session` و چند نام دیگر.
کلید و جداکننده می‌مانند و فقط مقدار `***` می‌شود. توکن `Bearer` و `Basic`
هم پنهان می‌شوند.

```text
(['"]?)(password|passwd|pwd|secret|token|api_key|apikey|authorization|cookie|session)(\1\s*[:=]\s*)(['"])([^'"]*)(['"])
(password|...)(\s*[:=]\s*)((?:(?:Bearer|Basic)\s+)?[^\s,;&"']+)
\b(Bearer|Basic)\s+[A-Za-z0-9._~+/=-]+
```

## خروجی واقعی JavaScript

```text
2024-05-01 level=info user=ali password=s3cr3t ok  →  2024-05-01 level=info user=ali password=*** ok
2024-05-01 level=debug token: abc.def.ghi user=bob  →  2024-05-01 level=debug token: *** user=bob
{"user":"ali","password":"p@ss","api_key":"K-123"}  →  {"user":"ali","password":"***","api_key":"***"}
Authorization: Bearer eyJhbGciOi.payload.sig  →  Authorization: ***
session='xyz789'; user=carol  →  session='***'; user=carol
call Bearer abc123 without key  →  call Bearer *** without key
no secrets in this line  →  no secrets in this line
masked total → 7
```

## خروجی واقعی پایتون

```text
2024-05-01 level=info user=ali password=s3cr3t ok  →  2024-05-01 level=info user=ali password=*** ok
2024-05-01 level=debug token: abc.def.ghi user=bob  →  2024-05-01 level=debug token: *** user=bob
{"user":"ali","password":"p@ss","api_key":"K-123"}  →  {"user":"ali","password":"***","api_key":"***"}
Authorization: Bearer eyJhbGciOi.payload.sig  →  Authorization: ***
session='xyz789'; user=carol  →  session='***'; user=carol
call Bearer abc123 without key  →  call Bearer *** without key
no secrets in this line  →  no secrets in this line
masked total → 7
```

## یافته‌ها

**۱) `\b` پیش از نقل‌قول کار نمی‌کند.** الگوی مقدار نقل‌قول‌دار اول با `\b`
نوشته شد و JSON را پنهان نکرد: بین `{` و `"` مرز کلمه نیست. با حذف `\b`
از الگوی نقل‌قول‌دار، `"password":"p@ss"` به `"password":"***"` تبدیل شد.
کلید بی‌نقل‌قول همچنان `\b` دارد.

**۲) الگوی نقل‌قول‌دار اول اجرا می‌شود.** برای JSON اول مقدار داخل
نقل‌قول پنهان می‌شود و بعد الگوی بی‌نقل‌قول چیزی برای گرفتن ندارد. اگر
برعکس بود، مقدار `"p@ss"` با `***` جایگزین می‌شد و نقل‌قول‌ها می‌ماندند.

**۳) نقل‌قول باز و بسته جدا ثبت می‌شود.** الگو `(["'])` را برای باز و
`(["'])` را برای بسته می‌گیرد و در جایگزینی همان‌ها را برمی‌گرداند، پس
`session='xyz789'` شد `session='***'` با همان تک‌نقل‌قول.

**۴) Authorization با Bearer یک جا پنهان می‌شود.** مقدار بی‌نقل‌قول می‌تواند
با `Bearer ` یا `Basic ` شروع شود، پس `Authorization: Bearer eyJ...` کامل
به `Authorization: ***` رسید. در خط بعدی الگوی `Bearer` تنها، توکن بدون کلید
را هم پنهان کرد: `call Bearer *** without key`.

**۵) نام کلید بی‌توجه به بزرگی است.** `PASSWORD=abc` و `Token=abc` پنهان
شدند. `mytoken` و `passwordless` نه، چون `\b` جلوی تطابق داخل کلمهٔ
بلندتر را می‌گیرد.

**۶) مقدار بی‌نقل‌قول تا جداکننده می‌رود.** `password=abc,user=ali;token=xyz`
شد `password=***,user=ali;token=***`. فاصله، ویرگول، سمی‌کالن، `&` و
نقل‌قول مقدار را قطع می‌کنند.

**۷) `countMasked` با شمردن `***` کار می‌کند.** روی خط نمونهٔ چندکلیدی عدد
`2` داد و مجموع هفت خط `7` شد. این عدد با تعداد جایگزینی‌ها در خروجی
یکی است.

**۸) ورودی غیررشته‌ای خطا نمی‌دهد.** `maskLog(12345)` همان `12345` را
برگرداند و رشتهٔ خالی خالی ماند.

## اجرا

```bash
node --test            # 16
py -3 -m pytest -q     # 16
node masklog.js
py -3 masklog.py
```
