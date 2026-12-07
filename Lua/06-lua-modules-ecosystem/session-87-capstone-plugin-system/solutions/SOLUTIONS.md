# پاسخ تمرین‌های جلسه ۸۹

## آسان
```lua
loader:registerPlugin({name="x", init=function(app) end})
loader:loadAll()
```

### ۲. Plugin از فایل
```lua
-- plugin.lua returns {name=..., init=...}
loader:registerFromFile("plugins/myplugin.lua")
```

## متوسط
```lua
-- dependencies: plugin.dependencies = {"other"}
-- loader resolves automatically
```

## سخت
```lua
-- sandbox: setfenv(2, sandboxEnv) before calling plugin.init
-- hot-reload: watch file, reload on change
```
