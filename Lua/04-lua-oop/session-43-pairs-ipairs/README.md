# جلسه ۴۳ — `__pairs` و `__ipairs` (custom iteration)

## اهداف یادگیری
- `__pairs` برای custom iteration با `pairs`
- نکته: در Lua 5.4، `__ipairs` حذف شده — `ipairs` دیگر metamethod را respect نمی‌کند
- iterator protocol در Lua
- generic for با custom objects

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۴۲

## `__pairs` و `__ipairs`

```lua
local mt = {
  __pairs = function(self)  -- ipairs در 5.4 دیگر کار نمی‌کند
    return function(t, k)
      -- custom iteration logic
    end, self, nil
  end
}
for k, v in pairs(obj) do ... end
```

## iterator protocol

یک iterator سه چیز برمی‌گرداند: function, state, control. در generic for استفاده می‌شود.

## کد این جلسه

`code/main.lua` custom iteration را با مثال‌های مختلف نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
