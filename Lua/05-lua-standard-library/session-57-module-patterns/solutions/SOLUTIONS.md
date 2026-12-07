# پاسخ تمرین‌های جلسه ۵۷

## آسان
```lua
-- table_mod: M._data برای state
-- counter_mod: return function() ... end
```

### ۲. Function module
```lua
local count = 0
return function() count = count + 1; return count end
```

## متوسط
```lua
-- private: local balance (نه M.balance)
-- class: return Obj با __index
```

## سخت
```lua
-- lazy: initialize on first access
-- caching: package.loaded check
```
