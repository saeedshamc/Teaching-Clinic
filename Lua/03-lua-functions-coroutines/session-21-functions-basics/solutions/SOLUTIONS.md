# پاسخ تمرین‌های جلسه ۲۱

## آسان

### ۱. Basic
```lua
local function greet(name)
  return "Hello, " .. name
end
```

### ۲. Multiple returns
```lua
local function minmax(a, b)
  if a < b then return a, b else return b, a end
end
```

## متوسط

### ۳. Anonymous for sort
```lua
table.sort(t, function(a, b) return a > b end)
```

### ۴. Function as value
```lua
local f = function(x) return x * 2 end
local g = f
```

## سخت

### ۵. Table of functions
```lua
local ops = {
  add = function(a,b) return a+b end,
  sub = function(a,b) return a-b end,
}
```

### 6. Compose
```lua
local function compose(f, g)
  return function(x) return f(g(x)) end
end
```
