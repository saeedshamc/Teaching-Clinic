# جلسه ۱۴ — for جنریک و Iteratorها

## اهداف یادگیری
- `for k, v in pairs(t) do ... end`
- `for i, v in ipairs(t) do ... end`
- تفاوت pairs و ipairs
- iterator functions
- custom iterators

## پیش‌نیازها
- جلسه‌های ۱–۱۳

## for جنریک (Generic For)

```lua
for var1, var2, ... in explist do
  -- body
end
```

`explist` می‌تواند چند مقدار برگرداند که به متغیرهای loop assign می‌شوند.

## pairs — همهٔ key-value ها

```lua
local t = {10, 20, 30, name = "Saeed"}
for k, v in pairs(t) do
  print(k, v)
end
-- خروجی: 1 10, 2 20, 3 30, name Saeed (ترتیب تضمین نیست)
```

## ipairs — فقط integer keys به ترتیب

```lua
local t = {10, 20, 30, name = "Saeed"}
for i, v in ipairs(t) do
  print(i, v)
end
-- خروجی: 1 10, 2 20, 3 30 (name چاپ نمی‌شود)
```

## تفاوت pairs و ipairs

| pairs | ipairs |
|---|---|
| همهٔ keys | فقط 1..n integer keys |
| ترتیب نامشخص | ترتیب 1,2,3,... |
| برای dict | برای array |

## custom iterator

```lua
local function countdown(n)
  return function()
    if n > 0 then
      n = n - 1
      return n
    end
  end
end

for i in countdown(5) do
  print(i)  -- 4 3 2 1 0
end
```

## iterator با state

```lua
local function values(t)
  local i = 0
  return function()
    i = i + 1
    if t[i] ~= nil then
      return i, t[i]
    end
  end
end

local t = {"a", "b", "c"}
for i, v in values(t) do
  print(i, v)
end
```

## کد این جلسه

`code/main.lua` pairs, ipairs و custom iterators را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
