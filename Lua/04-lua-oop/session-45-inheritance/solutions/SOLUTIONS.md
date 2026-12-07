# پاسخ تمرین‌های جلسه ۴۵

## آسان
```lua
local Dog = setmetatable({}, {__index = Animal})
Dog.__index = Dog
function Dog.new(name) return setmetatable({name=name}, Dog) end
```

### ۲. isinstance
```lua
local function isinstance(obj, class)
  local cls = getmetatable(obj)
  while cls do
    if cls == class then return true end
    local cmt = getmetatable(cls)
    cls = cmt and cmt.__index
  end
  return false
end
```

## متوسط
```lua
-- multi-level: Dog2 → Mammal → Animal
-- super: ParentClass.method(self, ...)
```

## سخت
```lua
-- abstract: base class with error() in methods
-- mixin: copy methods from multiple sources
```
