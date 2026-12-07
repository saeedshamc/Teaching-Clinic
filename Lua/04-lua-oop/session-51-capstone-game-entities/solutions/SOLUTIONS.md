# پاسخ تمرین‌های جلسه ۵۱

## آسان
```lua
Entity.__index = Entity
Player = setmetatable({}, {__index = Entity})
```

### ۲. Subclass
```lua
function Enemy:update(dt, target) ... end
```

## متوسط
```lua
-- polymorphic: for _, e in entities do e:update(dt) end
-- AI: move toward target, attack if close
```

## سخت
```lua
-- components: entity.components.position
-- collision: distance check between entities
```
