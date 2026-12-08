# تمرین‌های جلسه ۹۳ — Performance

## آسان
1. `Benchmark.measure` را برای مقایسه `each` و `map` روی آرایه ۱۰۰هزار تایی بنویسید.
2. یک memoized factorial function بنویسید.

## متوسط
3. `Benchmark.ips` را برای مقایسه `String#+`، `String#<<`، `String#concat` استفاده کنید.
4. `each_with_object` را برای فیلتر+transform در یک pass بازنویسی کنید.

## سخت
5. یک `LRUCache` با max size بنویسید که O(1) lookup داشته باشد.
6. یک benchmark suite برای مقایسه `sort`، `sort_by`، و `min_by` روی داده‌های بزرگ بنویسید.
