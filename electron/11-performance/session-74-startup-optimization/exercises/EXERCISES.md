# تمرین‌های جلسه ۷۴

## آسان
1. `did-finish-load` و `ready-to-show` را اندازه بگیرید.
2. یک splash screen ساده اضافه کنید که قبل از main window نمایش داده شود.

## متوسط
3. `app.commandLine.appendSwitch('js-flags', '--max-old-space-size=4096')` را برای memory toggle کنید.
4. `session.defaultSession.clearCache()` را در startup اضافه کنید و اثرش را اندازه بگیرید.

## سخت
5. V8 snapshot یا code cache را برای renderer فعال کنید.
6. `app.setAppLogsPath` را برای structured logging تنظیم کنید.
