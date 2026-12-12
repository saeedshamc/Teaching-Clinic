# تمرین‌های جلسه ۳۴ — Exception سفارشی

## آسان
1. `NotFoundException<T>` generic بسازید.
2. `ValidationException` با لیستی از خطاها بسازید.
3. `PaymentException` با ErrorCode بسازید.

## متوسط
4. سلسله‌مراتب: `AppException` → `BusinessException` → `OrderException` → `InvalidOrderException`.
5. exception با InnerException برای wrap کردن خطاهای پایین‌دستی.

## سخت
6. `Result<T>` در برابر Exception: مقایسه کنید کِی هر کدام بهتر است — exception برای programmer error، Result برای expected failure.
