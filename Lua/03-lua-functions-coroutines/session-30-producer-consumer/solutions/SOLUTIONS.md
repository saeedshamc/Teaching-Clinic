# پاسخ تمرین‌های جلسه ۳۰

## آسان

### ۱. Producer/consumer
```lua
local co = coroutine.create(function()
  for i = 1, 5 do coroutine.yield(i) end
end)
while true do
  local ok, v = coroutine.resume(co)
  if not v then break end
  print(v)
end
```

### ۲. yield data
```lua
coroutine.yield(data)
```

## متوسط

### ۳. Channel
```lua
-- مثل code/main.lua
```

### ۴. Scheduler
```lua
local tasks = {}
-- round-robin scheduling
```

## سخت

### ۵. Multiple producers
```lua
-- چند coroutine producer + چند consumer
```

### ۶. Backpressure
```lua
-- bounded channel با wait وقتی پر است
```
