# پاسخ تمرین‌های جلسه ۴۴

## آسان
```lua
local Point = {}
Point.__index = Point
function Point.new(x,y) return setmetatable({x=x,y=y}, Point) end
```

### ۲. Private
```lua
function Account.new()
  local _balance = 0
  return setmetatable({}, {
    __index = function(s,k) if k=="balance" then return _balance end end
  })
end
```

## متوسط
```lua
-- static: Class.method = function() ... end
-- instanceof: walk metatable chain
```

## سخت
```lua
-- validation: check args in new()
-- factory: Class.create() returns subclass
```
