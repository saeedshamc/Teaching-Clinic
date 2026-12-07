# جلسه ۵۷ — الگوهای Module

## اهداف یادگیری
- module patterns در Lua
- returning table vs function vs multiple values
- module با state
- module sandboxing

## پیش‌نیازها
- جلسه ۵۶

## الگوها

### ۱. Table module (رایج‌ترین)
```lua
local M = {}
function M.func() end
return M
```

### ۲. Function module (singleton)
```lua
local count = 0
return function() count = count + 1; return count end
```

### ۳. Multiple returns
```lua
-- نکته: require فقط اولین return را می‌دهد — از table استفاده کنید
return {alpha = fn1, beta = fn2}
```

### ۴. Module با state
```lua
local M = {_data = {}}
function M.set(k, v) M._data[k] = v end
function M.get(k) return M._data[k] end
return M
```

## کد این جلسه

`code/` چند module با الگوهای مختلف دارد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
