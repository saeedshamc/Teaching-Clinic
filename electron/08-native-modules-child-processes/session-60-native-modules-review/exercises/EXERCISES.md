# تمرین‌های جلسه ۶۰

## آسان
1. به `sys:info` یک فیلد `diskFree` با `fs.statfs` (Node 18.15+) اضافه کنید.
2. به log-processor یک شمارش `debug` اضافه کنید.

## متوسط
3. worker را طوری تغییر دهید که چند فایل را هم‌زمان hash کند (pool of workers).
4. برای utilityProcess یک timeout ۳۰ ثانیه‌ای اضافه کنید.

## سخت
5. یک چهارمین تکنیک اضافه کنید: WebAssembly برای یک محاسبهٔ سنگین (مثلاً image resize).
6. benchmark: همان checksum را با child_process، worker و utilityProcess اجرا وlatency را مقایسه کنید.
