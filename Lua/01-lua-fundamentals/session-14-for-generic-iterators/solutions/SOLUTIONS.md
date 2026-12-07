# پاسخ تمرین‌های جلسه ۱۴

## آسان

### ۱. pairs
```lua
local t = {a=1, b=2, c=3}
for k, v in pairs(t) do
  print(k, v)
end
```

### ۲. ipairs
```lua
local t = {10, 20, 30}
for i, v in ipairs(t) do
  print(i, v)
end
```

## متوسط

### ۳. Countdown iterator
```lua
local function countdown(n)
  return function()
    if n > 0 then
      n = n - 1
      return n
    end
  end
end
for i in countdown(5) do print(i) end
```

### ۴. Mixed table
```lua
local t = {1, 2, 3, name="x"}
for k, v in pairs(t) do print(k, v) end  -- همه
for i, v in ipairs(t) do print(i, v) end -- فقط 1,2,3
```

## سخت

### ۵. Fibonacci iterator
```lua
local function fib()
  local a, b = 0, 1
  return function()
    a, b = b, a + b
    return a
  end
end
for i in fib() do
  if i > 100 then break end
  print(i)
end
```

### ۶. Nested pairs
```lua
local t = {user={name="x", age=25}, settings={theme="dark"}}
for k, v in pairs(t) do
  if type(v) == "table" then
    for k2, v2 in pairs(v) do
      print(k .. "." .. k2, v2)
    end
  end
end
```
