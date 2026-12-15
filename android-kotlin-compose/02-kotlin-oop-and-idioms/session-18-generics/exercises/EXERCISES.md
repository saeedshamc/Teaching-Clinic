# تمرین‌های جلسه ۱۸ — Generics

## آسان

1. **generic class**: `class Wrapper<T>(val value: T)` بسازید.
2. **generic function**: `fun <T> List<T>.lastOrDefault(default: T): T` بنویسید.
3. **bounded**: `fun <T : Number> T.double(): Double` بنویسید.

## متوسط

4. **variance**: `Producer<out T>` و `Consumer<in T>` بسازید.
5. **star projection**: تابعی که `List<*>` بگیرد و size را چاپ کند.

## سخت

6. **where clause**: تابعی با دو bound (`Named` و `Aged`) بنویسید.
7. **reified**: `inline fun <reified T> filterIsInstance` بنویسید.
