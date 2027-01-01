# پروژهٔ جلسهٔ ۸ — Local DNS Playground

یک lab کامل بسازید:
- یک nginx container که روی `app.lab.test` و `api.lab.test` سرو می‌کند
- `extra_hosts` برای resolve محلی
- تست با curl که هر دو hostname درست به backend می‌رسند
- یک README که تفاوت این روش با DNS واقعی را توضیح دهد

## راه‌حل

از `docker-compose.yml` جلسهٔ ۲ به‌عنوان پایه استفاده کنید و `extra_hosts` اضافه کنید.
