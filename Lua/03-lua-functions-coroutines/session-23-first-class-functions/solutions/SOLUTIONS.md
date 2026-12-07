# پاسخ تمرین‌های جلسه ۲۳

## آسان

### ۱. Assign
```lua
local f = function(x) return x * 2 end
```

### ۲. As argument
```lua
local function apply(f, x) return f(x) end
apply(double, 5)
```

## متوسط

### ۳. map/filter
```lua
local function map(t, f)
  local r = {}
  for i, v in ipairs(t) do r[i] = f(v) end
  return r
end
```

### ۴. compose
```lua
local function compose(f, g)
  return function(x) return f(g(x)) end
end
```

## سخت

### ۵. reduce
```lua
local function reduce(t, f, init)
  local acc = init
  for _, v in ipairs(t) do acc = f(acc, v) end
  return acc
end
```

### ۶. Currying
```lua
local function add(a)
  return function(b) return a + b end
end
print(add(5)(3))  -- 8
```
