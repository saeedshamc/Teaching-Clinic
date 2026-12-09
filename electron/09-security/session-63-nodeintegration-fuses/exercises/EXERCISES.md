# تمرین‌های جلسه ۶۳

## آسان
1. `fuse.js` را طوری تغییر دهید که فقط `RunAsNode` را OFF کند و بقیه را دست‌نخورده بگذارد.
2. به `SECURE_WEB_PREFERENCES` یک `spellcheck: false` اضافه کنید.

## متوسط
3. یک اسکریپت `check-security.js` بنویسید که همهٔ `BrowserWindow`ها را در کد اسکن کند و اگر `nodeIntegration: true` یا `contextIsolation: false` پیدا کرد fail شود.
4. `will-navigate` را طوری تنظیم کنید که فقط navigation به `file://` و `https://` اجازه دهد.

## سخت
5. یک CI step بنویسید که بعد از build، `fuse.js` و سپس `codesign` را اجرا کند.
6. `GrantFileProtocolExtraPrivileges` را OFF کنید و تست کنید چه چیزی می‌شکند — راه‌حل را پیدا کنید.
