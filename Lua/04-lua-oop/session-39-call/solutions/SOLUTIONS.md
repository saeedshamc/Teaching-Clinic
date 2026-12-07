# پاسخ تمرین‌های جلسه ۳۹

## آسان
```lua
local t = setmetatable({}, {__call = function(s, ...) return ... end})
print(t(1,2,3))
```

### ۲. Counter
```lua
local function makeCounter()
  local n = 0
  return setmetatable({}, {__call = function() n = n + 1; return n end})
end
```

## متوسط
```lua
-- callable + methods مثل code/main.lua
```

## سخت
```lua
-- DSL: query = Query.new():where(...):orderBy(...)
-- callable برای execute
```
