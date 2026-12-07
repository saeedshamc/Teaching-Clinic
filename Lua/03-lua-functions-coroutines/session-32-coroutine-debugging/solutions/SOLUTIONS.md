# پاسخ تمرین‌های جلسه ۳۲

## آسان

### ۱. Status
```lua
print(coroutine.status(co))
```

### ۲. Traceback
```lua
local ok, err = coroutine.resume(co)
print(err)
```

## متوسط

### ۳. Logging
```lua
local function log(msg)
  print(coroutine.running(), msg)
end
```

### ۴. sethook
```lua
debug.sethook(function(event, line)
  print(line, event)
end, "l")
```

## سخت

### ۵. Pitfalls
```lua
-- resume dead → false
-- yield outside → error
```

### ۶. Debug wrapper
```lua
local function debugResume(co, ...)
  local ok, result = coroutine.resume(co, ...)
  print("status:", coroutine.status(co))
  return ok, result
end
```
