# تمرین‌های جلسه ۶۷

## آسان
1. `audit.js` را طوری تغییر دهید که `webPreferences` را در همهٔ `BrowserWindow`ها پیدا و بررسی کند.
2. یک rule اضافه کنید که `loadURL` با `http://` را flag کند.

## متوسط
3. audit.js را به یک ESLint plugin تبدیل کنید.
4. یک CI step اضافه کنید که اگر audit.js exit 1 کند، build را fail کند.

## سخت
5. یک penetration test script بنویسید که IPC endpoints را با malformed inputs fuzz کند.
6. یک security score محاسبه کنید (0-100) بر اساس تعداد findings و severity.
