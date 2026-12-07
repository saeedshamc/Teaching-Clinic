# جلسه ۵۴ — الگوهای OO: Strategy, Decorator, Adapter

## اهداف یادگیری
- Strategy pattern
- Decorator pattern
- Adapter pattern
- ترکیب الگوها برای flexible design

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۵۳

## الگوها

### Strategy
```lua
local function sortWith(strategy, data)
  return strategy(data)
end
-- strategies: sortByName, sortByAge, sortByDate
```

### Decorator
```lua
local function withLogging(fn)
  return function(...)
    print("calling")
    return fn(...)
  end
end
```

### Adapter
```lua
local function adaptLegacy(oldAPI)
  return {
    newMethod = function(...) return oldAPI.oldMethod(...) end
  }
end
```

## کد این جلسه

`code/main.lua` هر سه الگو را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
