# جلسه ۴۴ — ساخت کلاس با metatable (constructor)

## اهداف یادگیری
- constructor pattern با metatable
- `new` method
- instance vs class methods
- private fields با closures

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۴۳

## Constructor Pattern

```lua
local Point = {}
Point.__index = Point

function Point.new(x, y)
  return setmetatable({x=x, y=y}, Point)
end

function Point:distance(other)
  return math.sqrt((self.x - other.x)^2 + (self.y - other.y)^2)
end

local p = Point.new(1, 2)
```

## Private fields

نکته: closure فقط وقتی کار می‌کند که متدها **داخل** constructor تعریف شوند (upvalue). برای متدهای خارج از کلاس، از convention با `_` + `__newindex` guard استفاده کنید — یا متدها را داخل `new` تعریف کنید.

## کد این جلسه

`code/main.lua` چند class مختلف را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
