# راه‌حل تمرین‌های جلسهٔ ۸

## ۱. رکوردها
`dig example.com` → A: 23.x/96.x (متغیر)، MX ندارد (example.com ایمیل ندارد)، TXT: چند رکورد، NS: a.iana-servers.net.

## ۲. TTL
TTL از ۵۳۶۰۰ یا مشابه شروع و کم می‌شود — هر query از cache جدید TTL کمتر نشان می‌دهد تا به authoritative برسد و reset شود.

## ۳. CNAME chain
`www.github.com` → `github.com` → A records. `dig +trace` یا `dig CNAME` برای دیدن زنجیره.

## ۴. hosts trick
`docker run --add-host app.lab.test:127.0.0.1 ...` یا در `/etc/hosts` بنویسید `127.0.0.1 app.lab.test` → `curl http://app.lab.test` کار می‌کند.

## ۵. propagation
بستگی به TTL resolverهای میانی دارد — از چند دقیقه تا TTL قدیمی (ساعت‌ها). برای تغییر سریع، TTL را قبل از تغییر موقتاً کم کنید (مثلاً 300)، بعد برگردانید.
