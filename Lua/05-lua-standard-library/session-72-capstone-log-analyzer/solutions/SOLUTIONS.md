# پاسخ تمرین‌های جلسه ۷۲

## آسان
```lua
for line in io.lines(path) do
  local level = line:match("%[(%w+)%]")
  counts[level] = (counts[level] or 0) + 1
end
```

### ۲. Error types
```lua
local errType = msg:match("^(%w+):")
```

## متوسط
```lua
-- hourly: extract hour from timestamp
-- distribution: table with hour keys
```

## سخت
```lua
-- rotation: detect date changes in log
-- anomaly: compare hourly counts to average
```
