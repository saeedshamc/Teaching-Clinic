# تمرین‌های جلسه ۱۰

## آسان
1. در `main.js` عرض پنجره را به 1200 تغییر دهید.
2. `preload.js` را طوری تغییر دهید که `appName` هم expose کند.

## متوسط
3. یک IPC handler جدید `get-timestamp` اضافه کنید که زمان فعلی را برگرداند.
4. در `renderer.js` یک دکمه اضافه کنید که `getSystemInfo` را صدا بزند.

## سخت
5. `contextIsolation` را موقتاً `false` کنید و تفاوت را در DevTools ببینید، بعد برگردانید.
6. یک `ipcMain.handle` برای خواندن فایل با `fs` بنویسید و از renderer استفاده کنید.
