# پاسخ تمرین‌های جلسه ۴۰

## آسان
```lua
Class.__tostring = function(self)
  return "Class{...}"
end
```

### ۲. Protection
```lua
setmetatable({}, {__metatable = "locked"})
```

## متوسط
```lua
__tostring = function(self)
  return string.format("%s(id=%d)", name, self.id)
end
```

## سخت
```lua
-- recursive: track visited tables
-- error: __tostring + error()
```
