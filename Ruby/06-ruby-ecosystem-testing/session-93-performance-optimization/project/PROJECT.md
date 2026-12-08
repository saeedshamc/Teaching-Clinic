# پروژه جلسه ۹۳ — Benchmark Suite

## صورت مسئله
یک benchmark suite بسازید که مقایسه کند:

1. `Array#sort` vs `Array#sort_by` روی آرایه ۱۰۰هزار تایی اعداد تصادفی
2. `String#+` vs `String#<<` vs `String#concat` روی ۱۰هزار iteration
3. `Hash#[]` با symbol vs string keys
4. `each` vs `map` vs `each_with_object` روی transform+filter
5. Memoized vs non-memoized Fibonacci(35)

##rubric ارزیابی
- [ ] `Benchmark.ips` برای micro-benchmarks
- [ ] `Benchmark.measure` برای macro-benchmarks
- [ ] نتایج با `compare!` نمایش داده شود
- [ ] حداقل ۵ benchmark مختلف
- [ ] خروجی readable باشد
