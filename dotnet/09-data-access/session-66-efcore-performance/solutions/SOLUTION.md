# پاسخ تمرین‌های جلسه ۶۶

1. N+1 = query در loop؛ راه‌حل: Include
2. Read-only queries بدون change tracking
3. Bulk delete بدون loading entities
4. Include = single JOIN query؛ AsSplitQuery = multiple queries — برای large collections بهتر
5. `EF.CompileQuery((ctx, param) => ...)`
6. Benchmark با Stopwatch — AsNoTracking ~2x faster
