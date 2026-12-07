# جلسه ۴ — انواع داده در Lua

## اهداف یادگیری
- هشت نوع دادهٔ Lua 5.4
- `type()` و `typeof()` برای بررسی نوع
- nil, boolean, number (integer/float), string
- table, function, userdata, thread

## پیش‌نیازها
- جلسه‌های ۱–۳

## انواع داده

Lua هشت نوع داده دارد:

| نوع | مثال | توضیح |
|---|---|---|
| `nil` | `nil` | عدم وجود مقدار |
| `boolean` | `true`, `false` | true/false |
| `number` | `42`, `3.14` | integer یا float |
| `string` | `"hello"`, `'world'` | متن |
| `table` | `{1,2,3}`, `{a=1}` | همه‌کاره‌ترین نوع |
| `function` | `function() end` | توابع |
| `userdata` | (C API) | دادهٔ C |
| `thread` | `coroutine.create()` | coroutine |

## بررسی نوع

```lua
print(type(42))        -- number
print(type("hi"))      -- string
print(type({}))        -- table
print(type(nil))       -- nil
print(type(print))     -- function
```

## number: integer vs float

Lua 5.3+ دو زیرنوع number دارد:

```lua
local a = 10       -- integer
local b = 10.0     -- float
local c = 10 / 2   -- 5.0 (float! چون / همیشه float می‌دهد)
local d = 10 // 2  -- 5 (integer division)
local e = 10 % 3   -- 1
local f = 2^10     -- 1024.0
```

```lua
print(math.type(10))    -- integer
print(math.type(10.0))  -- float
print(math.type(1/0))   -- float (inf)
```

## string

```lua
local s1 = "double quotes"
local s2 = 'single quotes'
local s3 = [[multiline
string]]
local s4 = [==[with ]] inside]==]
```

## boolean و truthiness

```lua
print(nil == false)  -- false! در Lua فقط nil و false falsy هستند
print(0 == false)    -- false! صفر truthy است
if 0 then print("yes") end  -- چاپ می‌شود
```

## table — همه‌کاره

```lua
local arr = {1, 2, 3}           -- آرایه
local dict = {a = 1, b = 2}     -- دیکشنری
local mixed = {1, 2, a = "x"}   -- mixed
local obj = {x = 10, y = 20}    -- شبیه object
```

## کد این جلسه

`code/main.lua` همهٔ انواع را با مثال نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
