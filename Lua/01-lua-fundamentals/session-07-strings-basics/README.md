# جلسه ۷ — Stringها: مبانی

## اهداف یادگیری
- ساخت و استفاده از string
- `#` برای طول
- indexing با `[n]`
- `..` برای concat
- `tostring` و `tonumber`

## پیش‌نیازها
- جلسه‌های ۱–۶

## ساخت String

```lua
local s1 = "double quotes"
local s2 = 'single quotes'
local s3 = [[multiline]]
local s4 = "with \"escaped\" quotes"
local s5 = "with \n newline"
local s6 = "tab\there"
```

## طول و Indexing

```lua
local s = "hello"
print(#s)           -- 5
print(s:byte(1))    -- 104 (h در ASCII)
print(s:byte(5))    -- 111 (o)
print(string.char(104))  -- "h"
```

## Concat

```lua
local a = "hello"
local b = "world"
print(a .. " " .. b)  -- "hello world"

-- با number
print("age: " .. 25)        -- "age: 25"
print("result: " .. 1 + 2)  -- ERROR! ".." تقدم بالاتری از + ندارد
-- درست: print("result: " .. (1 + 2))
```

## tostring و tonumber

```lua
print(tostring(42))        -- "42"
print(tostring(3.14))      -- "3.14"
print(tostring(true))      -- "true"
print(tostring(nil))       -- "nil"
print(tostring({}))        -- "table: 0x..."

print(tonumber("42"))      -- 42
print(tonumber("3.14"))    -- 3.14
print(tonumber("0x10"))    -- 16 (hex)
print(tonumber("abc"))     -- nil
print(tonumber("42abc"))   -- nil
```

## String متدها (method syntax)

```lua
local s = "hello world"
print(s:upper())           -- "HELLO WORLD"
print(s:lower())           -- "hello world"
print(s:len())             -- 11
print(s:sub(1, 5))         -- "hello"
print(s:find("world"))     -- 7 9
print(s:gsub("o", "0"))    -- "hell0 w0rld"
```

## کد این جلسه

`code/main.lua` مبانی string را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
