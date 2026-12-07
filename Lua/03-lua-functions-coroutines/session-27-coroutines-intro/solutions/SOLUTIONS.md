# پاسخ تمرین‌های جلسه ۲۷

## آسان

### ۱. Basic
```lua
local co = coroutine.create(function()
  print("hello")
end)
coroutine.resume(co)
```

### ۲. yield
```lua
coroutine.yield("value")
```

## متوسط

### ۳. With values
```lua
local co = coroutine.create(function(a)
  local b = coroutine.yield(a + 1)
  return b * 2
end)
coroutine.resume(co, 5)  -- 6
coroutine.resume(co, 10) -- 20
```

### ۴. Generator
```lua
local function gen(n)
  return coroutine.create(function()
    for i = 1, n do coroutine.yield(i) end
  end)
end
```

## سخت

### ۵. Status
```lua
print(coroutine.status(co))  -- suspended/running/dead
```

### ۶. Nested
```lua
local co1 = coroutine.create(function()
  local co2 = coroutine.create(function() coroutine.yield() end)
  coroutine.resume(co2)
end)
```
