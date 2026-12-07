# جلسه ۲۲ — چند Return Value و Multi-assign

## اهداف یادگیری
- چند return value در Lua
- `return a, b, c`
- multi-assignment
- first value only vs all values
- return در function calls

## پیش‌نیازها
- جلسه‌های ۱–۲۱

## چند return value

```lua
local function minmax(a, b)
  if a < b then
    return a, b
  else
    return b, a
  end
end

local min, max = minmax(5, 3)  -- min=3, max=5
```

## Multi-assignment

```lua
local a, b, c = 1, 2, 3
print(a, b, c)  -- 1 2 3

local x, y, z = f()  -- f چند مقدار برمی‌گرداند
```

## First value only

```lua
local function f()
  return 1, 2, 3
end

print(f())        -- 1 2 3 (همه)
local a = f()     -- a = 1 (فقط اولی)
print(a)          -- 1
```

## Return در function calls

```lua
local function f()
  return 1, 2, 3
end

local function g(...)
  local args = {...}
  print(#args)  -- 3
end

g(f())  -- f() به ۳ آرگومان تبدیل می‌شود!
```

## Table.unpack برای spread

```lua
local t = {1, 2, 3}
print(table.unpack(t))  -- 1 2 3

local function f(...)
  print(...)
end
f(table.unpack(t))  -- 1 2 3
```

## کد این جلسه

`code/main.lua` چند return و multi-assign را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
