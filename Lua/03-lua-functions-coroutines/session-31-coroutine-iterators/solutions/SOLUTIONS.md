# پاسخ تمرین‌های جلسه ۳۱

## آسان

### ۱. Array iterator
```lua
local function iter(t)
  return coroutine.wrap(function()
    for i, v in ipairs(t) do coroutine.yield(i, v) end
  end)
end
```

### ۲. Infinite
```lua
local function naturals()
  return coroutine.wrap(function()
    local i = 0
    while true do i = i + 1 coroutine.yield(i) end
  end)
end
```

## متوسط

### ۳. map/filter
```lua
local function map(iter, f)
  return coroutine.wrap(function()
    for v in iter do coroutine.yield(f(v)) end
  end)
end
```

### ۴. Fibonacci
```lua
local function fib()
  return coroutine.wrap(function()
    local a, b = 0, 1
    while true do
      coroutine.yield(a)
      a, b = b, a + b
    end
  end)
end
```

## سخت

### ۵. Composition
```lua
local iter = naturals()
local evens = filter(iter, function(x) return x % 2 == 0 end)
local squares = map(evens, function(x) return x * x end)
```

### ۶. State
```lua
local function range(start, stop, step)
  return coroutine.wrap(function()
    for i = start, stop, step do coroutine.yield(i) end
  end)
end
```
