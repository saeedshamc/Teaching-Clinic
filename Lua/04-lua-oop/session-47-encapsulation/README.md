# جلسه ۴۷ — Encapsulation با closures

## اهداف یادگیری
- private fields با closure
- public interface
- data hiding
- getter/setter patterns

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۴۶

## Encapsulation در Lua

Lua keyword برای private ندارد — با closure:

```lua
function Counter.new()
  local count = 0  -- private
  return {
    increment = function() count = count + 1 end,
    get = function() return count end,
    reset = function() count = 0 end,
  }
end
```

## الگوها

- **Closure-based:** state در upvalue
- **Convention:** `_field` برای "private"
- **__newindex guard:** جلوگیری از دسترسی مستقیم

## کد این جلسه

`code/main.lua` چند الگوی encapsulation را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
