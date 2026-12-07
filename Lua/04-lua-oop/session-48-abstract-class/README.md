# جلسه ۴۸ — Abstract/base class pattern

## اهداف یادگیری
- abstract class در Lua
- interface-like behavior
- template method pattern
- contract enforcement

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۴۷

## Abstract Class در Lua

Lua abstract keyword ندارد — با error() در base methods:

```lua
local Shape = {}
Shape.__index = Shape
function Shape.new() error("cannot instantiate abstract class") end
function Shape:area() error("must implement area()") end
function Shape:name() error("must implement name()") end
```

## Template Method Pattern

Base class متد نهایی را تعریف می‌کند که abstract methods را صدا می‌زند:

```lua
function Shape:describe()
  return self:name() .. " area: " .. self:area()
end
```

## کد این جلسه

`code/main.lua` abstract class pattern را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
