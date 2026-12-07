# پاسخ تمرین‌های جلسه ۴۹

## آسان
```lua
local function Mixin(target, source)
  for k, v in pairs(source) do target[k] = v end
  return target
end
```

### ۲. Combine
```lua
local Duck = Mixin(Mixin({}, Walkable), Swimmable)
```

## متوسط
```lua
-- applyMixins(cls, mixin1, mixin2)
-- conditional: if cap == "walk" then ...
```

## سخت
```lua
-- MRO: track mixin order, resolve conflicts
-- composition: obj has-a capability objects
```
