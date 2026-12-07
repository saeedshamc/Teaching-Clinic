# پاسخ تمرین‌های جلسه ۹۲

## آسان
```lua
print(collectgarbage("count"))  -- KB used
```

### ۲. Weak keys
```lua
local cache = setmetatable({}, {__mode = "k"})
cache[key] = value  -- key gc می‌شود اگر ref نداشته باشد
```

## متوسط
```lua
-- leak: closure captures bigData
local function leak() local big = {}; return function() return big end end
-- fix: weak table یا explicit cleanup
```

## سخت
```lua
collectgarbage("setpause", 110)  -- default
collectgarbage("setpause", 200)  -- less GC
collectgarbage("setstepmul", 200) -- faster steps
```
