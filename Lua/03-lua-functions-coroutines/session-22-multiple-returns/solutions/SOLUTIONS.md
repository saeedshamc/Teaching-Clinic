# پاسخ تمرین‌های جلسه ۲۲

## آسان

### ۱. Two returns
```lua
local function swap(a, b)
  return b, a
end
```

### ۲. Multi-assign
```lua
local x, y = f()
```

## متوسط

### ۳. Return in calls
```lua
local function g(...)
  print(...)
end
g(f())  -- f() spreads
```

### ۴. unpack
```lua
local t = {1, 2, 3}
f(table.unpack(t))
```

## سخت

### ۵. Three returns
```lua
local function rgb()
  return 255, 0, 0
end
```

### ۶. select
```lua
local function count(...)
  return select('#', ...)
end
```
