# جلسه ۶۷ — `debug` library

## اهداف یادگیری
- `debug.traceback` برای stack traces
- `debug.getinfo` برای function info
- `debug.sethook` برای debugging hooks
- `debug.getlocal`, `debug.setlocal`

## پیش‌نیازها
- جلسه‌های ۱ تا ۶۶

## توابع اصلی

```lua
debug.traceback(msg)          -- stack trace
debug.getinfo(func_or_level)  -- function info
debug.getlocal(level, n)      -- local variable
debug.sethook(hook, mask)     -- set hook
```

## مثال

```lua
local function foo()
  print(debug.traceback("in foo"))
end
local function bar() foo() end
bar()
```

## نکته

`debug` برای debugging و introspection است — در production کد نباید استفاده شود.

## کد این جلسه

`code/main.lua` debug functions را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
