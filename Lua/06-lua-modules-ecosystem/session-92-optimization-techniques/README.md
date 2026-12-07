# جلسه ۹۴ — بهینه‌سازی: تکنیک‌های Lua

## اهداف یادگیری
- local caching برای functions و globals
- table pre-allocation
- string building با table.concat
- avoiding temporary tables
- numeric for vs generic for
- memoization

## پیش‌نیازها
- جلسه‌های ۱ تا ۹۳

## تکنیک‌ها

### ۱. Local Caching

```lua
-- کند
for i = 1, 1000000 do
  math.sin(i)  -- global lookup هر بار
end

-- سریع
local sin = math.sin
for i = 1, 1000000 do
  sin(i)  -- local lookup
end
```

### ۲. Table Pre-allocation

```lua
-- کند: table رشد می‌کند
local t = {}
for i = 1, 10000 do t[i] = i end

-- سریع: از قبل اندازه بده
local t = table.create and table.create(10000) or {}
for i = 1, 10000 do t[i] = i end
```

### ۳. String Building

```lua
-- کند: O(n²)
local s = ""
for i = 1, 10000 do s = s .. i end

-- سریع: O(n)
local parts = {}
for i = 1, 10000 do parts[i] = tostring(i) end
local s = table.concat(parts)
```

### ۴. Numeric For

```lua
-- کندتر برای array
for k, v in pairs(t) do ... end

-- سریع‌تر برای array
for i = 1, #t do local v = t[i] ... end
```

### ۵. Avoid Temporary Tables

```lua
-- کند: table جدید در هر iteration
for i = 1, 10000 do
  local point = {x=i, y=i*2}  -- allocation
end

-- سریع: reuse table
local point = {x=0, y=0}
for i = 1, 10000 do
  point.x = i; point.y = i*2
end
```

## کد این جلسه

`code/optimized.lua` — before/after comparisons.
`code/main.lua` — benchmark.
`project/solution/` — الگوهای بهینه.
