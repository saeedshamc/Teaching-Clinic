# پاسخ تمرین‌های جلسه ۵۴

## آسان
```lua
local strategies = {byName = fn1, byAge = fn2}
table.sort(data, strategies.byName)
```

### ۲. Decorator
```lua
local function withLogging(fn)
  return function(...) print("call"); return fn(...) end
end
```

## متوسط
```lua
-- decorator: wrapper object holds component
-- adapter: new interface wraps old API
```

## سخت
```lua
-- runtime: obj:setStrategy(s)
-- chain: dec3(dec2(dec1(base)))
```
