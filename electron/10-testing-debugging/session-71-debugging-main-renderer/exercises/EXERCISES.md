# تمرین‌های جلسه ۷۱

## آسان
1. `--inspect-brk` را به scripts اضافه کنید تا debugger قبل از اجرا بایستد.
2. یک `webContents.on('did-fail-load')` handler اضافه کنید.

## متوسط
3. یک log file بنویسید که errorها را در `app.getPath('logs')` ذخیره کند.
4. `console-message` handler را طوری تغییر دهید که فقط ERROR level را forward کند.

## سخت
5. یک remote debugging setup بنویسید که بتوانید از دستگاه دیگر attach شوید.
6. یک health check endpoint اضافه کنید که وضعیت renderer را گزارش دهد.
