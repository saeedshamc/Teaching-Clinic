# پاسخ تمرین‌های جلسه ۵۲

## آسان
```lua
Plugin.__index = Plugin
function Plugin.new(name) return setmetatable({name=name}, Plugin) end
```

### ۲. Manager
```lua
function PM:register(p) table.insert(self._plugins, p) end
```

## متوسط
```lua
-- hooks: on(event, fn), emit(event, ...)
-- plugins: Logger, Cache با init/update/destroy
```

## سخت
```lua
-- dependencies: topological sort
-- hot-reload: destroy + re-register
```
