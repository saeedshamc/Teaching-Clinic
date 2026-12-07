# پاسخ تمرین‌های جلسه ۵۳

## آسان
```lua
local function createAnimal(type, name)
  if type == "dog" then return Dog.new(name) end
end
```

### ۲. Singleton
```lua
local _instance = nil
function Config.getInstance()
  if not _instance then _instance = {} end
  return _instance
end
```

## متوسط
```lua
-- emitter: on/off/emit با listener list
-- observer: subject holds emitter, notifies on change
```

## سخت
```lua
-- factory registry: types[name] = constructor
-- lazy singleton: create on first access
```
