# پاسخ تمرین‌های جلسه ۷۹

## آسان
```lua
-- stub
local stub = function() return "fake" end

-- spy
local calls = {}
local spy = function(...)
  table.insert(calls, {...})
  return realFn(...)
end
```

### ۲. Mock
```lua
local mock = {}
mock.expect = {"save", "with", "returns"}
```

## متوسط
```lua
-- DI: constructor dependency
function Service.new(db) self.db = db end
-- test: Service.new(fakeDB)
```

## سخت
```lua
-- mini framework: track calls, verify expectations
```
