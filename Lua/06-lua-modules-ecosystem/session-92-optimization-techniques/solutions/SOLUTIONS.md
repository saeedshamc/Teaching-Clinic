# پاسخ تمرین‌های جلسه ۹۴

## آسان
```lua
local sin = math.sin  -- cache once
for i = 1, N do sin(i) end
```

### ۲. String building
```lua
local parts = {}
for i = 1, N do parts[i] = tostring(i) end
local s = table.concat(parts)
```

## متوسط
```lua
for i = 1, #t do process(t[i]) end  -- fastest for arrays
for i, v in ipairs(t) do process(v) end  -- also fast
```

## سخت
```lua
-- object pool: reuse tables instead of creating new
local pool = {}
local function getObj() return table.remove(pool) or {} end
local function releaseObj(o) table.insert(pool, o) end
```
