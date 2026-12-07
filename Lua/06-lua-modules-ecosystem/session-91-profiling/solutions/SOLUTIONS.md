# پاسخ تمرین‌های جلسه ۹۳

## آسان
```lua
local p = Profiler.new()
p:start()
myFunc()
p:stop()
p:report()
```

### ۲. Call counts
```lua
for name, count in pairs(p.calls) do print(name, count) end
```

## متوسط
```lua
-- line profiling
p:startLine()
work()
p:stopLine()
local top = p:getTopLines(10)
```

## سخت
```lua
-- sampling: debug.sethook(fn, "", 1000) — every 1000 instructions
-- memory: collectgarbage("count") before/after
```
