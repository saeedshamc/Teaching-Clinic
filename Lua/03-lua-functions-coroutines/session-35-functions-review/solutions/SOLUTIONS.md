# پاسخ تمرین‌های جلسه ۳۵

## آسان

### ۱. Multiple returns
```lua
local function multi()
  return 1, "two", true
end
```

### ۲. Closure counter
```lua
local function counter()
  local n = 0
  return function() n = n + 1; return n end
end
```

## متوسط

### ۳. Generic map
```lua
local function map(t, f)
  local r = {}
  for i, v in ipairs(t) do r[i] = f(v) end
  return r
end
```

### ۴. Coroutine iterator
```lua
local function iter(n)
  return coroutine.wrap(function()
    while n > 0 do coroutine.yield(n); n = n - 1 end
  end)
end
```

## سخت

### ۵. Cooperative scheduler
```lua
-- مثل code/main.lua scheduler
```

### ۶. Task queue با priority
```lua
-- sorted insert by priority
```
