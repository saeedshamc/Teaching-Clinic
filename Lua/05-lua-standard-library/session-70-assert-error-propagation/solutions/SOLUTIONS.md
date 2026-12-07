# پاسخ تمرین‌های جلسه ۷۰

## آسان
```lua
assert(x > 0, "x must be positive")
assert(type(x) == "number", "x must be number")
```

### ۲. Error levels
```lua
error("msg", 0)  -- no location
error("msg", 1)  -- current function
error("msg", 2)  -- caller
```

## متوسط
```lua
-- propagation: error("context: " .. err, 2)
-- descriptive: include type, value, expected
```

## سخت
```lua
-- strategy: different handlers per error type
-- logging: debug.traceback on error
```
