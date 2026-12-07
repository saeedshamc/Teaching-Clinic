# پاسخ تمرین‌های جلسه ۳۴

## آسان

### ۱. Line reader
```lua
local function lines(file)
  return coroutine.wrap(function()
    for line in io.lines(file) do coroutine.yield(line) end
  end)
end
```

### ۲. Pipeline
```lua
-- مثل code/main.lua
```

## متوسط

### ۳. Multi-stage
```lua
local stages = {f1, f2, f3}
```

### ۴. Error handling
```lua
local ok, err = pcall(stage, input)
```

## سخت

### ۵. Parallel
```lua
-- چند consumer coroutine برای parallel processing
```

### ۶. Progress
```lua
-- count processed lines, print progress
```
