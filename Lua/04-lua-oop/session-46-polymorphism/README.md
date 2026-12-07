# جلسه ۴۶ — Polymorphism و method dispatch

## اهداف یادگیری
- polymorphism در Lua
- duck typing
- dynamic dispatch
- interface-like behavior

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۴۵

## Polymorphism در Lua

Lua typing داینامیک است — polymorphism طبیعی است:

```lua
local function process(animal)
  print(animal:speak())  -- هر object با speak کار می‌کند
end
process(Dog.new("Rex"))  -- Woof!
process(Cat.new("Tom"))  -- Meow!
```

## Duck Typing

"اگر چیزی مثل اردک راه برود و صدای اردک بدهد، اردک است" — نیازی به interface نیست.

## نکات

- method dispatch در runtime انجام می‌شود
- هر object با method مناسب کار می‌کند
- خطا در runtime اگر method وجود نداشته باشد

## کد این جلسه

`code/main.lua` polymorphism را با مثال‌های مختلف نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
