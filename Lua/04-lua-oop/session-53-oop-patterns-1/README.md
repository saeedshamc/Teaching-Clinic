# جلسه ۵۳ — الگوهای OO: Factory, Singleton, Observer

## اهداف یادگیری
- Factory pattern
- Singleton pattern
- Observer pattern
- ترکیب الگوها با metatables

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۵۲

## الگوها

### Factory
```lua
local function createAnimal(type, name)
  if type == "dog" then return Dog.new(name)
  elseif type == "cat" then return Cat.new(name) end
end
```

### Singleton
```lua
local Config = {}
function Config.getInstance()
  if not Config._instance then Config._instance = {} end
  return Config._instance
end
```

### Observer
```lua
subject:on("event", function(data) ... end)
subject:emit("event", data)
```

## کد این جلسه

`code/main.lua` هر سه الگو را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
