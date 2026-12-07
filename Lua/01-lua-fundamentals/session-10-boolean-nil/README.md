# جلسه ۱۰ — Boolean و Nil

## اهداف یادگیری
- truthiness در Lua
- nil به‌عنوان "absence of value"
- `and`, `or`, `not` با مقادیر غیر boolean
- nil vs false vs 0 vs ""
- idioms رایج با nil

## پیش‌نیازها
- جلسه‌های ۱–۹

## Truthiness — هر چه falsy نیست truthy است

در Lua فقط دو مقدار falsy هستند:
- `nil`
- `false`

**همهٔ مقادیر دیگر truthy هستند** — حتی `0` و `""`.

```lua
print(0 == false)     -- false! صفر truthy است
print("" == false)    -- false! رشتهٔ خالی truthy است
if 0 then print("yes") end  -- چاپ می‌شود
if "" then print("yes") end -- چاپ می‌شود
```

## nil — عدم وجود مقدار

```lua
local x = nil
print(x)        -- nil
print(type(x))  -- nil

-- nil vs false
print(nil == false)  -- false
print(nil == nil)    -- true
```

## Logical operators با مقادیر غیر boolean

`and` و `or` در Lua **مقدار** برمی‌گردانند نه boolean:

```lua
print(1 and 2)        -- 2 (اولین falsy یا آخرین)
print(nil and 2)      -- nil (اولین falsy)
print(1 or 2)         -- 1 (اولین truthy)
print(nil or 2)       -- 2
print(false or nil)   -- nil
print(false or "x")   -- "x"
print(0 or "x")       -- 0 (صفر truthy است!)
print("" or "x")      -- "" (رشتهٔ خالی truthy است!)
```

## not operator

```lua
print(not nil)    -- true
print(not false)  -- true
print(not 0)      -- false (صفر truthy است)
print(not "")     -- false
print(not true)   -- false
```

## Idioms رایج با nil

### Default value
```lua
local function greet(name)
  name = name or "Guest"  -- اگر nil یا false → "Guest"
  print("Hello, " .. name)
end
greet("Saeed")  -- Hello, Saeed
greet()         -- Hello, Guest
```

### Existence check
```lua
local config = {debug = true}
if config.debug then
  print("debug mode")
end
-- یا
if config.debug ~= nil then
  print("debug is set")
end
```

### Early return
```lua
local function process(data)
  if not data then return end  -- nil یا false → خروج
  if type(data) ~= "table" then return end
  -- پردازش...
end
```

## کد این جلسه

`code/main.lua` truthiness و nil idioms را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
