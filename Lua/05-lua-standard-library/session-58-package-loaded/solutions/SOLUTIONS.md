# پاسخ تمرین‌های جلسه ۵۸

## آسان
```lua
print(package.loaded["mymod"])
package.loaded["mymod"] = nil
```

### ۲. Reload
```lua
package.loaded[name] = nil
require(name)
```

## متوسط
```lua
package.preload["x"] = function() return {...} end
package.searchpath("x", package.path)
```

## سخت
```lua
-- custom searcher: table.insert(package.searchers, fn)
-- hot-reload: watch files, clear package.loaded
```
