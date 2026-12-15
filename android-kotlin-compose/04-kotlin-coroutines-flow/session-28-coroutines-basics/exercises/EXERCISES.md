# تمرین‌های جلسه ۲۸ — Coroutineهای پایه

## آسان

1. **launch**: `launch { delay(1000); println("Done") }` بنویسید.
2. **async**: `async { delay(500); 42 }` و `await()` را تست کنید.
3. **runBlocking**: main را با runBlocking اجرا کنید.

## متوسط

4. **parallel**: دو async را موازی اجرا و زمان را اندازه بگیرید.
5. **job**: job را cancel کنید.

## سخت

6. **sequential vs parallel**: benchmark بین sequential و parallel.
7. **scope**: CoroutineScope بسازید و cancel کنید.
