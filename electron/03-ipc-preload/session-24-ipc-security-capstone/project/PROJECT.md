# پروژه نهایی فاز ۲ — Secure Mini App

یک اپ کامل بسازید با:
- contextIsolation + sandbox
- whitelist channels
- sender validation (`senderFrame.url`)
- payload validation برای همهٔ ورودی‌ها
- rate limiting per sender
- audit logging
- invoke/handle برای همهٔ عملیات

## معیارهای ارزیابی
- [ ] همهٔ handlerها checkSender + rateLimit دارند
- [ ] validation روی همهٔ ورودی‌ها
- [ ] audit log قابل مشاهده در UI
- [ ] بدون nodeIntegration و بدون remote module
