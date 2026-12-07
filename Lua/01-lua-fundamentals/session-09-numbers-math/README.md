# جلسه ۹ — Numberها و Math Library

## اهداف یادگیری
- integer vs float در Lua 5.4
- `math` library کامل
- `math.floor`, `math.ceil`, `math.abs`
- `math.sqrt`, `math.sin`, `math.cos`
- `math.random` و seed

## پیش‌نیازها
- جلسه‌های ۱–۸

## integer vs float

```lua
local a = 10      -- integer
local b = 10.0    -- float
local c = 10 / 2  -- 5.0 (float)
local d = 10 // 2 -- 5 (integer)

print(math.type(a))  -- integer
print(math.type(b))  -- float
print(math.type(c))  -- float
```

## math library — پایه

```lua
print(math.abs(-5))      -- 5
print(math.abs(-5.5))    -- 5.5
print(math.floor(3.7))   -- 3
print(math.ceil(3.2))    -- 4
print(math.max(1, 5, 3)) -- 5
print(math.min(1, 5, 3)) -- 1
print(math.fmod(10, 3))  -- 1.0 (float modulo)
print(math.modf(3.14))   -- 3, 0.14 (int part, frac part)
```

## math.sqrt و power

```lua
print(math.sqrt(16))   -- 4.0
print(math.sqrt(2))    -- 1.4142135623730951
print(2 ^ 10)          -- 1024.0
```

## math trig

```lua
print(math.sin(0))        -- 0.0
print(math.cos(0))        -- 1.0
print(math.tan(0))        -- 0.0
print(math.asin(1))       -- 1.5707963267948966 (π/2)
print(math.acos(1))       -- 0.0
print(math.atan(1))       -- 0.7853981633974483 (π/4)
print(math.atan2(1, 1))   -- 0.7853981633974483
print(math.pi)            -- 3.141592653589793
```

## math.random

```lua
-- بدون seed: همیشه sequence یکسان
print(math.random())           -- 0..1 float
print(math.random(10))         -- 1..10 integer
print(math.random(1, 100))     -- 1..100

-- با seed: sequence متفاوت
math.randomseed(os.time())
print(math.random(1, 100))
```

## math.huge و NaN

```lua
print(math.huge)        -- inf
print(-math.huge)       -- -inf
print(0/0)              -- nan
print(1/0)              -- inf
print(-1/0)             -- -inf
```

## کد این جلسه

`code/main.lua` math library را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
