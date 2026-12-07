# پاسخ تمرین‌های جلسه ۵۶

## آسان
```lua
-- mymod.lua
local M = {}
function M.hello() return "hi" end
return M
```

### ۲. package.path
```lua
print(package.path)
```

## متوسط
```lua
-- function module: return function() ... end
-- multiple: return M, helper
```

## سخت
```lua
-- sub-modules: require("lib.utils") → lib/utils.lua
-- reload: package.loaded[name] = nil; require(name)
```
