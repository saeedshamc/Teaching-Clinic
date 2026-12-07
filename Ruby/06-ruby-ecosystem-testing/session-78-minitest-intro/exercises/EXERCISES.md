# تمرین‌های جلسه ۷۸ — Minitest مقدمه

## آسان
1. یک کلاس `StringFormatter` بنویسید و برایش تست minitest بسازید.
2. `setup` و `teardown` را در یک تست استفاده کنید.

## متوسط
3. `assert_raises` را برای exception handling تست کنید.
4. `assert_in_delta` را برای اعداد اعشاری تست کنید.
5. Spec-style minitest (`describe`/`it`) را امتحان کنید.

## سخت
6. یک test suite کامل برای یک کلاس `BankAccount` با deposit/withdraw/balance بنویسید.
7. تست‌هایی بنویسید که edge caseها را پوشش دهند (صفر، منفی، nil).
8. از `Minitest::Mock` برای تست یک کلاس که به external service وابسته است استفاده کنید.
