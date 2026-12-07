# پاسخ تمرین‌های جلسه ۵۵

## آسان
```lua
-- God object → composition with focused classes
-- Tight coupling → DI with parameters
```

### ۲. Composition
```lua
User.new = function()
  return {storage = Storage.new(), validator = Validator.new()}
end
```

## متوسط
```lua
-- DI: function(db, logger) instead of require
-- factory: register/create pattern
```

## سخت
```lua
-- framework: plugin + DI + observer
-- refactor: extract responsibilities
```
