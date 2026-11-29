# تمرین‌های جلسه ۱۲۰ — FFI

## آسان
1. `pow` از libm را صدا بزنید: `pow(2, 10)` باید 1024 برگرداند.
2. `sqrt` را برای محاسبهٔ جذر استفاده کنید.

## متوسط
3. یک تابع C ساده بنویسید (`native/mylib.c`) که دو عدد را جمع می‌کند و از Flutter صدا بزنید.
4. `ffigen` را برای تولید bindings از یک header file ساده تنظیم کنید.

## سخت
5. یک struct را با FFI پاس بدهید (مثلاً `Point { double x, y }`).
6. callback از C به Dart را با `Pointer<NativeFunction>` پیاده کنید.
7. `hooks` package را برای build خودکار native code در Flutter 3.22+ تنظیم کنید.
