# تمرین‌های جلسه ۸۰ — Minitest Mocks

## آسان
1. `Minitest::Mock` را برای یک HTTP client ساده استفاده کنید.
2. `stub` را برای موقتاً تغییر یک متد استفاده کنید.

## متوسط
3. `expect` با آرگومان‌های مختلف و `verify` را تست کنید.
4. `OrderProcessor` را با mock payment و notifier تست کنید.
5. `Time.stub(:now, ...)` را برای deterministic time تست استفاده کنید.

## سخت
6. یک `FakeDatabase` بنویسید که interface یک DB را شبیه‌سازی کند.
7. تست کنید که متد درست با آرگومان درست صدا زده شده (نه فقط اینکه صدا زده شده).
8. Mockهای تو در تو (mock که mock برمی‌گرداند) بسازید.
