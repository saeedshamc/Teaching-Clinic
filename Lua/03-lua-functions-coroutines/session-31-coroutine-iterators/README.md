# جلسه ۳۱ — Coroutine به‌عنوان Iterator

## اهداف یادگیری
- iterator protocol در Lua
- coroutine.wrap برای custom iterators
- iterator با state
- iterator برای infinite sequences
- iterator composition

## پیش‌نیازها
- جلسه‌های ۱–۳۰

## Iterator Protocol

در Lua، یک iterator تابعی است که در هر فراخوانی:
- یک مقدار برمی‌گرداند (یا nil برای پایان)
- می‌تواند چند مقدار برگرداند

```lua
local function iter(t)
  local i = 0
  return function()
    i = i + 1
    return t[i]  -- nil وقتی تمام شد
  end
end

for v in iter({"a", "b", "c"}) do
  print(v)
end
```

## Coroutine Iterator

```lua
local function iter(t)
  return coroutine.wrap(function()
    for i, v in ipairs(t) do
      coroutine.yield(i, v)
    end
  end)
end

for i, v in iter({"a", "b", "c"}) do
  print(i, v)
end
```

## Infinite Iterator

```lua
local function naturals()
  return coroutine.wrap(function()
    local i = 0
    while true do
      i = i + 1
      coroutine.yield(i)
    end
  end)
end

for i in naturals() do
  if i > 10 then break end
  print(i)
end
```

## Iterator با State

```lua
local function countdown(n)
  return coroutine.wrap(function()
    for i = n, 1, -1 do
      coroutine.yield(i)
    end
  end)
end

for i in countdown(5) do
  print(i)
end
```

## Iterator Composition

```lua
local function map(iter, f)
  return coroutine.wrap(function()
    for v in iter do
      coroutine.yield(f(v))
    end
  end)
end

local function filter(iter, f)
  return coroutine.wrap(function()
    for v in iter do
      if f(v) then coroutine.yield(v) end
    end
  end)
end

local nums = {1, 2, 3, 4, 5}
local iter = ipairs(nums)
local evens = filter(iter, function(x) return x % 2 == 0 end)
for v in evens do
  print(v)
end
```

## کد این جلسه

`code/main.lua` coroutine iterators را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
