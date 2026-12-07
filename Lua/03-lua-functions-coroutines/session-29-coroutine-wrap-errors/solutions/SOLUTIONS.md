# پاسخ تمرین‌های جلسه ۲۹

## آسان

### ۱. wrap
```lua
local gen = coroutine.wrap(function()
  coroutine.yield(1)
end)
print(gen())
```

### ۲. Error handling
```lua
local ok, err = pcall(gen)
```

## متوسط

### ۳. wrap vs resume
```lua
-- resume: ok, result
-- wrap: result, errors propagate
```

### ۴. Traceback
```lua
local ok, err = coroutine.resume(co)
print(err)  -- شامل stack
```

## سخت

### ۵. close
```lua
coroutine.close(co)
```

### ۶. Nested errors
```lua
local function safeResume(co)
  local ok, err = coroutine.resume(co)
  if not ok then print("error:", err) end
end
```
