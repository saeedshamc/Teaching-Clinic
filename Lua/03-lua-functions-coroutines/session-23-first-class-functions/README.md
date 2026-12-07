# جلسه ۲۳ — First-Class Functions

## اهداف یادگیری
- function به‌عنوان first-class citizen
- function را به‌عنوان آرگومان پاس دادن
- function را return کردن
- higher-order functions
- map, filter, reduce الگوها

## پیش‌نیازها
- جلسه‌های ۱–۲۲

## First-Class Functions

در Lua توابع **first-class citizens** هستند — می‌توان آن‌ها را:
- به متغیر assign کرد
- به‌عنوان آرگومان پاس داد
- از تابع return کرد
- در table ذخیره کرد

```lua
local f = function(x) return x * 2 end  -- assign
local g = f                              -- alias
print(g(5))                              -- 10
```

## Function به‌عنوان آرگومان

```lua
local function apply(f, x)
  return f(x)
end

local function double(x) return x * 2 end
print(apply(double, 5))  -- 10
```

## Function return کردن

```lua
local function makeMultiplier(n)
  return function(x)
    return x * n
  end
end

local double = makeMultiplier(2)
local triple = makeMultiplier(3)
print(double(5))  -- 10
print(triple(5))  -- 15
```

## Higher-Order Functions

```lua
local function map(t, f)
  local result = {}
  for i, v in ipairs(t) do
    result[i] = f(v)
  end
  return result
end

local function filter(t, f)
  local result = {}
  for _, v in ipairs(t) do
    if f(v) then table.insert(result, v) end
  end
  return result
end

local nums = {1, 2, 3, 4, 5}
local doubled = map(nums, function(x) return x * 2 end)
local evens = filter(nums, function(x) return x % 2 == 0 end)
print(table.concat(doubled, ", "))  -- 2,4,6,8,10
print(table.concat(evens, ", "))    -- 2,4
```

## کد این جلسه

`code/main.lua` first-class functions را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
