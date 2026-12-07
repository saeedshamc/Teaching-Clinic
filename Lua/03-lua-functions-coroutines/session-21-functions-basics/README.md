# جلسه ۲۱ — توابع: مبانی

## اهداف یادگیری
- تعریف تابع با `function`
- پارامترها و آرگومان‌ها
- `return` و چند return
- local function vs global
- function به‌عنوان مقدار

## پیش‌نیازها
- جلسه‌های ۱–۲۰

## تعریف تابع

```lua
local function greet(name)
  return "Hello, " .. name
end

function greetGlobal(name)  -- global function
  return "Hi, " .. name
end
```

## پارامترها

```lua
local function add(a, b)
  return a + b
end

print(add(3, 4))  -- 7
```

## چند return value

```lua
local function divmod(a, b)
  return math.floor(a / b), a % b
end

local q, r = divmod(17, 5)  -- q=3, r=2
```

## return بدون مقدار

```lua
local function log(msg)
  print("LOG:", msg)
  -- بدون return → nil برمی‌گرداند
end

local result = log("test")  -- result = nil
```

## function به‌عنوان مقدار

```lua
local f = function(x)
  return x * 2
end

local g = f  -- alias
print(g(5))  -- 10
```

## anonymous function

```lua
local list = {1, 2, 3}
table.sort(list, function(a, b) return a > b end)
```

## کد این جلسه

`code/main.lua` مبانی توابع را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
