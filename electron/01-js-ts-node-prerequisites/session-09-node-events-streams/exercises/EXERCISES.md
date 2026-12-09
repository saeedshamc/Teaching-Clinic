# تمرین‌های جلسه ۹

## آسان
1. یک `EventEmitter` سفارشی بسازید که event `data` emit کند.
2. `Buffer.from("Hello").toString("base64")` را اجرا کنید.

## متوسط
3. یک `Transform` stream بنویسید که متن را به uppercase تبدیل کند.
4. `pipeline` را برای کپی فایل با compression (gzip) استفاده کنید.

## سخت
5. یک `Duplex` stream بنویسید که هم بخواند هم بنویسد.
6. Event loop را با `process.nextTick`، `setImmediate` و `setTimeout` تست کنید.
