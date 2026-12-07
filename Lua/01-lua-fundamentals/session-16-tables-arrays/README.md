# جلسه ۱۶ — Table به‌عنوان آرایه

## اهداف یادگیری
- ساخت table با `{}`
- indexing با `[n]` (از ۱ شروع می‌شود!)
- `#` برای طول
- `table.insert` و `table.remove`
- iterate با ipairs

## پیش‌نیازها
- جلسه‌های ۱–۱۵

## ساخت table

```lua
local t = {}                    -- خالی
local arr = {10, 20, 30}        -- با مقادیر
local t2 = {1, 2, 3, x = "hi"}  -- mixed
```

## Indexing — از ۱ شروع می‌شود!

```lua
local arr = {10, 20, 30}
print(arr[1])  -- 10 (نه 0!)
print(arr[2])  -- 20
print(arr[3])  -- 30
print(arr[0])  -- nil
print(arr[4])  -- nil
```

## طول table

```lua
local arr = {1, 2, 3, 4, 5}
print(#arr)  -- 5

-- # فقط برای sequence (1..n) کار می‌کند
local t = {1, nil, 3}  -- hole!
print(#t)  -- ممکن است 1 یا 3 باشد (undefined behavior)
```

## table.insert و table.remove

```lua
local t = {1, 2, 3}
table.insert(t, 4)       -- {1,2,3,4}
table.insert(t, 1, 0)    -- {0,1,2,3,4}
table.remove(t)          -- {0,1,2,3}
table.remove(t, 1)       -- {1,2,3}
```

## Iterate با ipairs

```lua
local arr = {"a", "b", "c"}
for i, v in ipairs(arr) do
  print(i, v)  -- 1 a, 2 b, 3 c
end
```

## Table constructor با separator

```lua
local t = {1, 2, 3}
local t2 = {[1] = "a", [2] = "b"}  -- explicit keys
local t3 = {x = 1, y = 2}          -- string keys
```

## کد این جلسه

`code/main.lua` table به‌عنوان آرایه را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
