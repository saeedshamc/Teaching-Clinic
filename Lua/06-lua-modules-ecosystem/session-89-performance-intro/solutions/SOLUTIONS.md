# پاسخ تمرین‌های جلسه ۹۱

## آسان
```lua
local bench = Bench.new()
bench:run("test", 10000, function() ... end)
```

### ۲. local vs global
```lua
local x = 1  -- fast
globalVar = 1  -- slow (hash lookup)
```

## متوسط
```lua
-- table.concat(parts, sep) — O(n) یک بار
-- s = s .. part — O(n²) برای concat مکرر
```

## سخت
```lua
-- allocation: count garbage created
collectgarbage("count") before/after
```
