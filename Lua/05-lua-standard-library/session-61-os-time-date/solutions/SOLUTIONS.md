# پاسخ تمرین‌های جلسه ۶۱

## آسان
```lua
print(os.time())
print(os.date("%Y-%m-%d"))
local t = os.time({year=2024, month=1, day=1})
```

### ۲. Timestamp
```lua
os.time({year=2024, month=6, day=15, hour=12})
```

## متوسط
```lua
os.date("%Y-%m-%d %H:%M:%S")
local start = os.clock()
-- code
local elapsed = os.clock() - start
```

## سخت
```lua
-- add days: os.time({...}) + (days * 86400)
-- uptime: track start time, compute diff
```
