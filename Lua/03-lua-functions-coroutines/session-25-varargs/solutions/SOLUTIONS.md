# پاسخ تمرین‌های جلسه ۲۵

## آسان

### ۱. Varargs
```lua
local function sum(...)
  local t = {...}
  local s = 0
  for _, v in ipairs(t) do s = s + v end
  return s
end
```

### ۲. select count
```lua
local function count(...) return select('#', ...) end
```

## متوسط

### ۳. table.pack
```lua
local function f(...)
  local t = table.pack(...)
  for i = 1, t.n do print(t[i]) end
end
```

### ۴. Forward
```lua
local function wrapper(...) logger(...) end
```

## سخت

### ۵. Defaults
```lua
local function f(...)
  local t = table.pack(...)
  local a = t[1] or "default"
  local b = t[2] or 0
end
```

### ۶. select skip
```lua
local function skip2(...) return select(3, ...) end
```
