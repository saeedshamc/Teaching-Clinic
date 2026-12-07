# جلسه ۹۵ — مرور Performance و Best Practices

## اهداف یادگیری
- جمع‌بندی مفاهیم performance
- decision tree برای optimization
- real-world performance patterns
- checklist نهایی

## پیش‌نیازها
- جلسه‌های ۱ تا ۹۴

## Performance Checklist

```
□ local caching برای functions پرکاربرد
□ table.concat برای string building
□ numeric for برای arrays
□ object pool برای entities مکرر
□ table pre-allocation برای داده‌های بزرگ
□ weak tables برای cache
□ memoization برای محاسبات تکراری
□ GC tuning برای real-time
□ profiling قبل از optimization
```

## چه زمانی optimize؟

1. **اول correctness** — درست کار کند
2. **بعد benchmark** — hotspot را پیدا کن
3. **بعد optimize** — فقط hotspotها
4. **آخر verify** — دوباره benchmark

## الگوهای رایج

| الگو | مشکل | راه‌حل |
|---|---|---|
| `s = s .. x` در loop | O(n²) | table.concat |
| `math.floor` global | lookup overhead | local cache |
| `pairs` روی array | hash iteration | numeric for |
| new table در loop | allocation | object pool |
| deep recursion | stack overflow | iterative |

## کد این جلسه

`code/main.lua` — مرور کامل با checklist.
`project/solution/` — mini framework بهینه.
