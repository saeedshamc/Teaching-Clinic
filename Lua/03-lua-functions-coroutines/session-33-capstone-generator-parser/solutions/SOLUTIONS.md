# پاسخ تمرین‌های جلسه ۳۳

## آسان

### ۱. Range
```lua
local function range(a, b, s)
  return coroutine.wrap(function()
    for i = a, b, s do coroutine.yield(i) end
  end)
end
```

### ۲. Tokenizer
```lua
local function tokenize(s)
  return coroutine.wrap(function()
    for t in s:gmatch("%S+") do coroutine.yield(t) end
  end)
end
```

## متوسط

### ۳. Fibonacci
```lua
local function fib()
  return coroutine.wrap(function()
    local a, b = 0, 1
    while true do coroutine.yield(a) a, b = b, a+b end
  end)
end
```

### ۴. State machine
```lua
local function sm()
  return coroutine.wrap(function()
    coroutine.yield("idle")
    coroutine.yield("running")
    coroutine.yield("done")
  end)
end
```

## سخت

### ۵. Expression parser
```lua
-- مثل code/main.lua
```

### ۶. Composition
```lua
local tokens = tokenize(expr)
local parsed = parse(tokens)
```
