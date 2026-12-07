# پاسخ تمرین‌های جلسه ۳۶

## آسان
```lua
local mt = {}
local t = setmetatable({}, mt)
print(getmetatable(t) == mt)
```

### ۲. Protected
```lua
local t = setmetatable({}, {__metatable = "locked"})
print(getmetatable(t))  -- "locked"
```

## متوسط
```lua
local shared = {}
local t1 = setmetatable({}, shared)
local t2 = setmetatable({}, shared)
```

## سخت
```lua
print(getmetatable("hello"))  -- string metatable
local t = setmetatable({}, {__index = function() return "x" end})
print(rawget(t, "k"))  -- nil (bypass)
```
