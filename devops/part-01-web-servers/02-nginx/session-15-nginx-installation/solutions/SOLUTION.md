# راه‌حل تمرین‌های جلسهٔ ۱۵

## ۱. nginx -V
configure arguments → `--with-http_ssl_module`, `--with-http_v2_module`, `--with-compat` و... هر `--with-*` یک module کامپایل‌شده است.

## ۲. stable vs mainline
stable: production-ready، minor changes. mainline: features جدید، برای testing. Production → stable.

## ۳. dynamic modules
`--with-compat` یک compatibility layer می‌سازد که به moduleهای third-party اجازه می‌دهد بدون rebuild کامل لود شوند.

## ۴. source build
`./configure --add-module=/path/to/module` یا `--add-dynamic-module=` برای dynamic.

## ۵. patch level
`nginx -v` version + چک security advisories در nginx.org/en/security_advisories.html + changelog.
