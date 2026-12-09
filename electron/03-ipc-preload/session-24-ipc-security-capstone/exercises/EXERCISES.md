# تمرین‌های جلسه ۲۴
## آسان
1. یک channel جدید با چک امنیتی اضافه کنید.
2. audit log را در فایل ذخیره کنید.
## متوسط
3. per-channel rate limit متفاوت تعریف کنید.
4. CSRF-like protection: token در preload که renderer باید بفرستد.
## سخت
5. یک IPC firewall بنویسید که channelها را whitelist کند.
6. fuzz testing: داده‌های نامعتبر تصادفی بفرستید و crash را تست کنید.
