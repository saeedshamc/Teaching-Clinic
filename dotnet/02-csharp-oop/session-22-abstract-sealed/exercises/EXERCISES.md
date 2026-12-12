# تمرین‌های جلسه ۲۲ — Abstract و Sealed

## آسان
1. `Vehicle` abstract با `Move()` abstract بسازید؛ `Car`, `Bike` پیاده‌سازی کنند.
2. `sealed class` برای `Config` بسازید.
3. `sealed override` را تست کنید.

## متوسط
4. Template Method: `ReportGenerator` با `CollectData()` و `Format()` abstract؛ `PdfReport` و `HtmlReport`.
5. abstract class با field و constructor مشترک بسازید.

## سخت
6. `PaymentProcessor` abstract با `Validate()`, `Process()`, `SendReceipt()` — فرزندها فقط `Validate`/`Process` را پیاده کنند و `SendReceipt` مشترک باشد.
