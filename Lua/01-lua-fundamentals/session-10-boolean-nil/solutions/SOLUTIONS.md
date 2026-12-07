# پاسخ تمرین‌های جلسه ۱۰

## آسان

### ۱. 0 == false
```lua
print(0 == false)  -- false! صفر truthy است
```

### ۲. "" == false
```lua
print("" == false)  -- false! رشتهٔ خالی truthy است
```

## متوسط

### ۳. Default value
```lua
local function greet(name)
  name = name or "Guest"
  print("Hello, " .. name)
end
```

### ۴. not operator
```lua
print(not nil)    -- true
print(not 0)      -- false
print(not "")     -- false
```

## سخت

### ۵. Multiple defaults
```lua
local function config(opts)
  opts = opts or {}
  local host = opts.host or "localhost"
  local port = opts.port or 8080
  local debug = opts.debug or false
  return {host=host, port=port, debug=debug}
end
```

### ۶. nil check
```lua
-- x ~= nil: فقط nil را چک می‌کند
-- x: nil و false هر دو را چک می‌کند
if x ~= nil then ... end  -- x exists (even if false)
if x then ... end          -- x is truthy
```
