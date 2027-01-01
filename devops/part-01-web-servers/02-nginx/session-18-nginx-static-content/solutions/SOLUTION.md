# راه‌حل تمرین‌های جلسهٔ ۱۸

## ۱. root vs alias
`root` مسیر کامل را append می‌کند: `/static/x` → `/var/www/static/x`. `alias` جایگزین می‌کند: `/static/x` → `/var/www/x`.

## ۲. try_files
اول `$uri` (file)، بعد `$uri/` (directory + index)، بعد `/index.html` (fallback).

## ۳. rewrite flags
- `permanent` = 301
- `redirect` = 302
- `last` = internal redirect و restart location matching
- `break` = stop processing، stay in current location

## ۴. SPA fallback
SPA router client-side کار می‌کند — nginx باید هر route را به index.html برگرداند تا JS لود شود.

## ۵. alias trap
`location /files` بدون `/` آخر می‌تواند `/filesXYZ` را هم match کند و path اشتباه بسازد — همیشه `/` آخر بگذارید.
