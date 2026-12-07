# پاسخ تمرین‌های جلسه ۳۷

## آسان
```lua
local mt = {__index = {color = "blue"}}
local t = setmetatable({}, mt)
print(t.color)
```

### ۲. Logging
```lua
local mt = {__index = function(self, k)
  print("access:", k)
  return self._data[k]
end}
```

## متوسط
```lua
local gp = {x = 1}
local p = setmetatable({}, {__index = gp})
local c = setmetatable({}, {__index = p})
print(c.x)  -- 1
```

## سخت
```lua
local cache = {}
local mt = {__index = function(self, k)
  if not cache[k] then cache[k] = expensive(k) end
  return cache[k]
end}
```
