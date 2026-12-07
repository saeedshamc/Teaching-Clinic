# پاسخ تمرین‌های جلسه ۲۶

## آسان

### ۱. Callback
```lua
local function process(data, cb)
  cb(data * 2)
end
```

### ۲. map/filter
```lua
local function map(t, f)
  local r = {}
  for i, v in ipairs(t) do r[i] = f(v) end
  return r
end
```

## متوسط

### ۳. compose
```lua
local function compose(f, g)
  return function(x) return f(g(x)) end
end
```

### ۴. partial
```lua
local function power(base)
  return function(exp) return base ^ exp end
end
```

## سخت

### ۵. EventEmitter
```lua
-- مثل code/main.lua
```

### ۶. pipe
```lua
local function pipe(...)
  local funcs = {...}
  return function(x)
    for _, f in ipairs(funcs) do x = f(x) end
    return x
  end
end
```
