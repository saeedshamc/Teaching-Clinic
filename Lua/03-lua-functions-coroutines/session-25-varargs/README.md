# جلسه ۲۵ — Varargs (...)

## اهداف یادگیری
- `...` برای آرگومان‌های متغیر
- `select` برای دسترسی به varargs
- `table.pack` و `table.unpack`
- varargs در function calls
- forward کردن varargs

## پیش‌نیازها
- جلسه‌های ۱–۲۴

## Varargs — آرگومان‌های متغیر

```lua
local function sum(...)
  local total = 0
  for _, v in ipairs({...}) do
    total = total + v
  end
  return total
end

print(sum(1, 2, 3))      -- 6
print(sum(1, 2, 3, 4))   -- 10
print(sum())             -- 0
```

## select('#', ...) — تعداد آرگومان‌ها

```lua
local function count(...)
  return select('#', ...)
end

print(count(1, 2, 3))  -- 3
print(count())         -- 0
```

## select(n, ...) — از n ام آرگومان

```lua
local function second(...)
  return select(2, ...)
end

print(second(10, 20, 30))  -- 20 30
```

## table.pack و table.unpack

```lua
local function args(...)
  local t = table.pack(...)
  print("n:", t.n)
  for i = 1, t.n do
    print(i, t[i])
  end
end

args("a", "b", "c")
```

## forward کردن varargs

```lua
local function logger(...)
  print("LOG:", ...)
end

local function wrapper(...)
  logger(...)  -- forward همهٔ آرگومان‌ها
end

wrapper("hello", "world", 42)
```

## varargs در middle

```lua
local function middle(first, ...)
  print("first:", first)
  print("rest:", ...)
end

middle(1, 2, 3, 4)  -- first: 1, rest: 2 3 4
```

## کد این جلسه

`code/main.lua` varargs را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
