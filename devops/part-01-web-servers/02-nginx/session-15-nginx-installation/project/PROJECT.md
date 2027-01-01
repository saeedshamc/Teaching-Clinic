# پروژهٔ جلسهٔ ۱۵ — Custom nginx Build

یک nginx با modules دلخواه بسازید:
- `--with-http_ssl_module --with-http_v2_module --with-compat`
- یک module third-party (مثل headers-more یا vts)
- Dockerfile که build کند و `nginx -V` را لاگ کند

## راه‌حل

از `Dockerfile.source` استفاده کنید و `--add-dynamic-module` یا `--add-module` اضافه کنید.
