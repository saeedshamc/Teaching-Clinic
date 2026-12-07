# پاسخ تمرین‌های جلسه ۹۵

## آسان
```lua
-- checklist در README
-- benchmark: os.clock() before/after
```

### ۲. Benchmark
```lua
local t = os.clock()
for i = 1, N do work() end
print(os.clock() - t)
```

## سخت
```lua
-- before/after: git stash, benchmark, unstash, benchmark
-- regression: store baseline ops/sec, fail if below threshold
```
