# تمرین‌های جلسه ۵۱ — Span و Memory

## آسان
1. `stackalloc int[10]` و پر کردن با مقادیر.
2. `Span<int>` از array و تغییر element.
3. `ReadOnlySpan<char>` برای string parsing.

## متوسط
4. `TryParseInt(ReadOnlySpan<char>)` بدون allocation.
5. `Memory<T>` برای async method.

## سخت
6. Benchmark: `string.Split` در برابر `Span` parsing — allocation difference.
