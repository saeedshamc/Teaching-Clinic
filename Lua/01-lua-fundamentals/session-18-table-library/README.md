# جلسه ۱۸ — Table Library

## اهداف یادگیری
- `table.insert`, `table.remove`
- `table.concat`
- `table.sort`
- `table.unpack` و `table.pack`
- `table.move`

## پیش‌نیازها
- جلسه‌های ۱–۱۷

## table.insert

```lua
local t = {1, 2, 3}
table.insert(t, 4)       -- {1,2,3,4}
table.insert(t, 1, 0)    -- {0,1,2,3,4}
table.insert(t, 5, 99)   -- {0,1,2,3,99,4}
```

## table.remove

```lua
local t = {1, 2, 3, 4}
table.remove(t)       -- {1,2,3} (آخرین)
table.remove(t, 1)    -- {2,3} (اولین)
table.remove(t, 2)    -- {2} (index 2)
```

## table.concat

```lua
local t = {"a", "b", "c"}
print(table.concat(t))       -- "abc"
print(table.concat(t, ", ")) -- "a, b, c"
print(table.concat(t, "-", 1, 2))  -- "a-b" (i, j)
```

## table.sort

```lua
local t = {5, 3, 8, 1, 9}
table.sort(t)                    -- {1,3,5,8,9}
table.sort(t, function(a, b) return a > b end)  -- {9,8,5,3,1}

local words = {"banana", "apple", "cherry"}
table.sort(words)  -- alphabetical
```

## table.unpack و table.pack

```lua
local t = {1, 2, 3}
print(table.unpack(t))  -- 1 2 3

local function f(...)
  local args = table.pack(...)
  print("n:", args.n, "args:", table.concat(args, ", ", 1, args.n))
end
f("a", "b", "c")
```

## table.move

```lua
local src = {1, 2, 3, 4, 5}
local dst = {}
table.move(src, 1, 5, 1, dst)  -- dst = {1,2,3,4,5}
print(table.concat(dst, ", "))
```

## کد این جلسه

`code/main.lua` table library را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
