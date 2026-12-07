# پاسخ تمرین‌های جلسه ۶۹

## آسان
```lua
local function makeError(msg, code)
  return setmetatable({message=msg, code=code}, {
    __tostring = function(s) return "Error["..s.code.."]: "..s.message end
  })
end
```

### ۲. Typed errors
```lua
local Errors = {Validation={code=400}, NotFound={code=404}}
```

## متوسط
```lua
-- Result: {ok=bool, value/error}
-- propagation: wrap error with context
```

## سخت
```lua
-- recovery: fallback, retry, circuit breaker
-- aggregation: collect all errors
```
