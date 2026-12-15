# پروژهٔ ۱۰ — پاک‌سازی و بازنویسی نشانی

این ابزار نشانی وب را استاندارد می‌کند: طرح و هاست کوچک، پورت پیش‌فرض حذف،
مسیر بدون اسلش تکراری و `.` و `..`، پارامترهای ردیابی حذف و پارامترها مرتب،
و کدگذاری `%` یکدست.

```text
^([A-Za-z][A-Za-z0-9+.-]*)://([^/?#]*)([^?#]*)(?:\?([^#]*))?(#.*)?$
^(utm_.*|fbclid|gclid|mc_cid|mc_eid)$          پارامتر ردیابی (بی‌توجه به بزرگی)
%([0-9A-Fa-f]{2})                              کدگذاری مسیر و پارامتر
```

## خروجی واقعی JavaScript

```text
HTTPS://Example.COM:443/a//b/./c/?utm_source=x&b=2&a=1#top
  → https://example.com/a/b/c?a=1&b=2#top
http://example.com:80/Path/%7Euser?fbclid=1&z=9&a=1
  → http://example.com/Path/~user?a=1&z=9
https://shop.example.com/item/../cart/?utm_medium=email&gclid=abc
  → https://shop.example.com/cart
https://example.com/a/%2e%2e/b
  → https://example.com/b
https://example.com/search?q=a%20b&tag=%d8%a7
  → https://example.com/search?q=a%20b&tag=%D8%A7
HTTPS://Example.com/#
  → https://example.com/
error → bad url: not a url
```

## خروجی واقعی پایتون

```text
HTTPS://Example.COM:443/a//b/./c/?utm_source=x&b=2&a=1#top
  → https://example.com/a/b/c?a=1&b=2#top
http://example.com:80/Path/%7Euser?fbclid=1&z=9&a=1
  → http://example.com/Path/~user?a=1&z=9
https://shop.example.com/item/../cart/?utm_medium=email&gclid=abc
  → https://shop.example.com/cart
https://example.com/a/%2e%2e/b
  → https://example.com/b
https://example.com/search?q=a%20b&tag=%d8%a7
  → https://example.com/search?q=a%20b&tag=%D8%A7
HTTPS://Example.com/#
  → https://example.com/
error → bad url: not a url
```

## یافته‌ها

**۱) هاست و طرح کوچک می‌شوند، مسیر نه.** `HTTPS://Example.COM/Path` شد
`https://example.com/Path`؛ حرف بزرگ `Path` ماند. نقطهٔ آخر هاست هم حذف شد.

**۲) پورت پیش‌فرض فقط برای طرح خودش حذف می‌شود.** `:443` روی `https` و `:80`
روی `http` حذف شد. `http://example.com:443/a` ماند، چون روی `http` پیش‌فرض
نیست.

**۳) `%2e%2e` پیش از نرمال‌سازی باز می‌شود.** `/a/%2e%2e/b` اول به
`/a/../b` و بعد به `/b` رسید. اگر ترتیب برعکس بود، پرش از مسیر تشخیص داده
نمی‌شد. این برای امنیت مسیر مهم است.

**۴) کدگذاری فقط برای کاراکترهای مجاز باز می‌شود.** `%7E` شد `~`، ولی `%20`
و `%D8%A7` (حرف فارسی) ماندند. حروف کوچک `%d8%a7` بزرگ شدند تا یکدست باشند.

**۵) پارامتر ردیابی حذف شد و ترتیب عوض شد.** `utm_source`، `fbclid`،
`utm_medium` و `gclid` رفتند؛ `a=1&b=2` ماند. با `stripTracking: false` و
`sortQuery: false` متن اصلی می‌ماند.

**۶) اگر پارامتری نماند `?` هم می‌رود.** `https://shop.example.com/item/../cart/`
با دو پارامتر ردیابی به `https://shop.example.com/cart` رسید.

**۷) `#` تنها حذف می‌شود.** `https://example.com/a#` شد `https://example.com/a`،
ولی `#top` ماند.

**۸) نشانی بدون طرح خطا می‌دهد.** `not a url` و `example.com/a` هر دو
`bad url` دادند. نشانی ریشه هم اسلش می‌گیرد: `https://example.com` شد
`https://example.com/`.

**۹) پارامتر بی‌مساوی حفظ می‌شود.** `?flag&b=1` شد `?b=1&flag`.

## اجرا

```bash
node --test            # 20
py -3 -m pytest -q     # 20
node urlrewrite.js
py -3 urlrewrite.py
```
