# پاسخ تمرین‌های جلسه ۵

## آسان

### ۱. Local vs global
```lua
local x = 10
y = 20
print(x, y)
```

### ۲. Shadowing
```lua
local v = 1
if true then
  local v = 2
  print(v)  -- 2
end
print(v)    -- 1
```

## متوسط

### ۳. Closure counter
```lua
local function counter()
  local n = 0
  return function()
    n = n + 1
    return n
  end
end
```

### ۴. For scope
```lua
for i = 1, 3 do
  local temp = i * 2
  print(temp)
end
-- temp اینجا nil است
```

## سخت

### ۵. Sandbox
```lua
local sandbox = setmetatable({}, {__index = _G})
local env = setmetatable({}, {__index = sandbox})
setfenv(1, env)  -- یا load با env parameter
```

### ۶. Nested upvalues
```lua
local function a()
  local x = 1
  local function b()
    local y = 2
    local function c()
      print(x + y)  -- هر دو upvalue
    end
    c()
  end
  b()
end
```
