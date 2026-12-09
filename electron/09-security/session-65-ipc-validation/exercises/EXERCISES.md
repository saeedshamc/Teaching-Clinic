# تمرین‌های جلسه ۶۵

## آسان
1. یک schema برای `settings:update` اضافه کنید که فقط `{theme: 'light'|'dark', fontSize: number}` را قبول کند.
2. rate limiter را طوری تنظیم کنید که per-window باشد نه per-channel.

## متوسط
3. یک middleware بنویسید که قبل از هر handler، senderFrame را چک کند و فقط frameهای trusted را قبول کند.
4. audit log را طوری تغییر دهید که args را sanitize کند (حذف password، token و...).

## سخت
5. یک fuzz test بنویسید که ۱۰۰۰ ورودی تصادفی به هر IPC بفرستد و مطمئن شود هیچ‌کدام crash نکنند.
6. یکCircuit breaker اضافه کنید که اگر یک channel بیش از N بار در M دقیقه fail شود، موقتاً آن را disable کند.
