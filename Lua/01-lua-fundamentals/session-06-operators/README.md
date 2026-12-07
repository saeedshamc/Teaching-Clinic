# جلسه ۶ — عملگرها در Lua

## اهداف یادگیری
- عملگرهای حسابی، مقایسه‌ای، منطقی
- عملگرهای bitwise (Lua 5.3+)
- عملگرهای string و length
- عملگرهای خاص: `..`, `#`, `//`

## پیش‌نیازها
- جلسه‌های ۱–۵

## عملگرهای حسابی

```lua
print(10 + 5)    -- 15
print(10 - 5)    -- 5
print(10 * 5)    -- 50
print(10 / 5)    -- 2.0 (float)
print(10 // 5)   -- 2 (integer division)
print(10 % 5)    -- 0 (modulo)
print(10 ^ 5)    -- 100000.0 (power)
print(-10)       -- unary minus
print(not true)  -- unary not
```

## عملگرهای مقایسه‌ای

```lua
print(1 == 1)    -- true
print(1 ~= 2)    -- true (not equal)
print(1 < 2)     -- true
print(1 <= 2)    -- true
print(2 > 1)     -- true
print(2 >= 1)    -- true
```

## عملگرهای منطقی

```lua
print(true and false)  -- false
print(true or false)   -- true
print(not true)        -- false

-- با مقادیر غیر boolean
print(1 and 2)    -- 2 (اولین falsy یا آخرین مقدار)
print(nil or 5)   -- 5 (اولین truthy)
print(false or nil or "default")  -- "default"
```

## عملگرهای string

```lua
local a = "hello"
local b = "world"
print(a .. b)        -- "helloworld" (concat)
print(#a)            -- 5 (length)
print(a .. " " .. b) -- "hello world"
```

## عملگرهای bitwise (Lua 5.3+)

```lua
print(5 & 3)    -- 1 (AND)
print(5 | 3)    -- 7 (OR)
print(5 ~ 3)    -- 6 (XOR)
print(~5)       -- -6 (NOT)
print(1 << 4)   -- 16 (left shift)
print(16 >> 2)  -- 4 (right shift)
```

## تقدم عملگرها

| تقدم | عملگر |
|---|---|
| بالا | `^` |
| | `not`, `#`, `-` (unary) |
| | `*`, `/`, `//`, `%` |
| | `+`, `-` |
| | `..` |
| | `<`, `>`, `<=`, `>=`, `~=`, `==` |
| | `&` |
| | `~` |
| | `\|` |
| | `and` |
| پایین | `or` |

## کد این جلسه

`code/main.lua` همهٔ عملگرها را با مثال نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
