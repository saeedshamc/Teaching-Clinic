# جلسه ۳۸ — `__newindex` برای نوشتن property

## اهداف یادگیری
- `__newindex` برای intercept کردن assignment
- validation روی property
- read-only properties
- computed properties

## پیش‌نیازها
- جلسه‌های ۳۶ و ۳۷

## `__newindex` چه زمانی صدا زده می‌شود؟

فقط وقتی key **جدید** است (در table وجود ندارد). برای keyهای موجود، assignment مستقیم انجام می‌شود.

```lua
local mt = {__newindex = function(self, key, value)
  print("setting", key, "to", value)
  rawset(self, key, value)
end}
local t = setmetatable({}, mt)
t.x = 10  -- intercepted
```

## الگوهای رایج

- **Validation:** قبل از set کردن، مقدار را چک کن
- **Read-only:** `error()` برای جلوگیری از تغییر
- **Logging:** همهٔ تغییرات را لاگ کن

## کد این جلسه

`code/main.lua` `__newindex` را با مثال‌های مختلف نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
