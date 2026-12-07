# جلسه ۵ — متغیرها و Scope

## اهداف یادگیری
- `local` vs global
- lexical scoping
- shadowing
- `_ENV` و environment
- best practice برای variable declaration

## پیش‌نیازها
- جلسه‌های ۱–۴

## Local vs Global

```lua
local x = 10      -- local: فقط در این block دیده می‌شود
x = 20            -- تغییر مقدار local

y = 30            -- global: در همه‌جا دیده می‌شود (در _G)
print(_G.y)       -- 30
```

**هشدار**: global variable ها در `_G` table ذخیره می‌شوند و می‌توانند conflict ایجاد کنند.

## Scope — محدودهٔ دید

```lua
local a = 1        -- scope: کل chunk

if true then
  local b = 2      -- scope: فقط داخل if
  print(a, b)      -- OK
end
-- print(b)        -- ERROR: b is nil اینجا

for i = 1, 3 do
  local c = i * 2  -- scope: فقط داخل loop
end
-- print(c)        -- ERROR
```\n
## Shadowing — سایه‌اندازی

```lua
local x = 10

if true then
  local x = 20    -- shadow می‌کند outer x
  print(x)        -- 20
end

print(x)          -- 10 (outer x تغییر نکرد)
```

## Upvalues — متغیرهای بیرونی در closure

```lua
local function counter()
  local count = 0
  return function()
    count = count + 1
    return count
  end
end

local c = counter()
print(c())  -- 1
print(c())  -- 2
print(c())  -- 3
```

## Best practices

1. **همیشه `local` استفاده کنید** — global فقط برای واقعاً global
2. **متغیر را نزدیک به استفاده تعریف کنید**
3. **shadowing را آگاهانه انجام دهید**
4. **نام‌های واضح**: `userCount` بهتر از `uc`

## `_ENV` — Environment

هر chunk یک `_ENV` دارد که environment را مشخص می‌کند:

```lua
print(_ENV)        -- table (global environment)
print(_ENV._G)     -- همان _G
```

## کد این جلسه

`code/main.lua` scope ها و shadowing را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
