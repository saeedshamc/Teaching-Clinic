# تمرین‌های جلسه ۳۰ — Structured Concurrency

## آسان

1. **coroutineScope**: دو launch داخل coroutineScope بگذارید.
2. **supervisorScope**: یک task fail شود و دیگری ادامه دهد.
3. **cancel**: job را cancel کنید.

## متوسط

4. **child-parent**: parent cancel شود و childها هم cancel شوند.
5. **async cancel**: deferred را cancel و await را تست کنید.

## سخت

6. **scope**: CoroutineScope با Job بسازید و lifecycle را مدیریت کنید.
7. **exception**: exception در child را مدیریت کنید.
