# تمرین‌های جلسه ۸۴ — RSpec Mocks

## آسان
1. `double` برای یک simple service بسازید.
2. `instance_double` را برای verified doubles استفاده کنید.

## متوسط
3. `expect(...).to receive(...).with(...)` را برای argument matching تست کنید.
4. `and_return` با چند مقدار متوالی تست کنید.
5. `and_raise` را برای error scenarios تست کنید.

## سخت
6. `as_stubbed_const` را برای stub کردن constants استفاده کنید.
7. Mockهای تو در تو (mock که mock برمی‌گرداند) بسازید.
8. تست کنید که متد **دقیقاً** یک بار صدا زده شده (`.once`).
