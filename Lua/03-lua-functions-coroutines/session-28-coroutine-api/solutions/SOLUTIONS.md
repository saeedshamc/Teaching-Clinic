# پاسخ تمرین‌های جلسه ۲۸

## آسان

### ۱. wrap
```lua
local gen = coroutine.wrap(function()
  coroutine.yield(1)
  coroutine.yield(2)
end)
print(gen())  -- 1
print(gen())  -- 2
```

### ۲. running
```lua
local co = coroutine.create(function()
  print(coroutine.running())
end)
coroutine.resume(co)
```

## متوسط

### ۳. Iterator
```lua
local function iter(t)
  local i = 0
  return coroutine.wrap(function()
    while t[i+1] do
      i = i + 1
      coroutine.yield(i, t[i])
    end
  end)
end
```

### ۴. Error handling
```lua
local ok, err = coroutine.resume(co)
```

## سخت

### ۵. Nested
```lua
local inner = coroutine.wrap(function() coroutine.yield(1) end)
local outer = coroutine.wrap(function() print(inner()) end)
outer()
```

### ۶. isyieldable
```lua
print(coroutine.isyieldable())  -- false در main
```
