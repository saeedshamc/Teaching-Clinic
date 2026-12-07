# جلسه ۳۹ — `__call` برای صدا زدن object

## اهداف یادگیری
- `__call` متادیتا
- object به‌عنوان تابع (functor)
- callable objects
- stateful functions

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۳۸

## `__call` چیست؟

وقتی یک table با `__call` در metatable دارد، می‌توانید آن را مثل تابع صدا بزنید:

```lua
local t = setmetatable({}, {__call = function(self, ...)
  print("called with:", ...)
end})
t(1, 2, 3)  -- works!
```

## کاربردها

- **Functor:** object که callable است
- **Stateful function:** تابع با state داخلی
- **DSL:** syntax شبیه تابع برای object

## کد این جلسه

`code/main.lua` `__call` را با مثال‌های مختلف نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
