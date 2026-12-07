# پاسخ تمرین‌های جلسه ۱۰۳

## آسان
```lua
local Weapon = Class.new()
function Weapon:init(name, damage)
  self.name = name
  self.damage = damage
end
```

### ۲. چند signal
```lua
obj.healthChanged = Signal.new()
obj.died = Signal.new()
obj.died:Connect(function() print("Died!") end)
```

## سخت
```lua
function Class.serialize(instance)
  local data = {__class = getmetatable(instance).__index._name}
  for k, v in pairs(instance) do
    if type(v) ~= "function" then data[k] = v end
  end
  return data
end
```
