# پاسخ تمرین‌های جلسه ۲۴

## آسان

### ۱. Counter
```lua
local function counter()
  local n = 0
  return function() n = n + 1 return n end
end
```

### ۲. Account
```lua
local function account(bal)
  return {
    get = function() return bal end,
    add = function(x) bal = bal + x end,
  }
end
```

## متوسط

### ۳. Pitfall fix
```lua
for i = 1, 3 do
  local j = i
  funcs[i] = function() return j end
end
```

### ۴. Multiple upvalues
```lua
local function f(a)
  return function(b)
    return a + b
  end
end
```

## سخت

### ۵. Memoization
```lua
local function memoize(f)
  local cache = {}
  return function(x)
    if cache[x] == nil then cache[x] = f(x) end
    return cache[x]
  end
end
```

### ۶. Iterator
```lua
local function range(n)
  local i = 0
  return function()
    i = i + 1
    if i <= n then return i end
  end
end
```
