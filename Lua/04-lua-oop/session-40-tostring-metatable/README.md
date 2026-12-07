# جلسه ۴۰ — `__tostring` و `__metatable`

## اهداف یادگیری
- `__tostring` برای نمایش سفارشی
- `__metatable` برای محافظت از metatable
- ترکیب با `tostring`/`print`

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۳۹

## `__tostring`

```lua
local Point = {}
Point.__index = Point
function Point.new(x, y)
  return setmetatable({x=x, y=y}, Point)
end
Point.__tostring = function(self)
  return "(" .. self.x .. "," .. self.y .. ")"
end
print(Point.new(3, 4))  -- (3,4)
```

## `__metatable`

```lua
local protected = setmetatable({}, {__metatable = "locked"})
print(getmetatable(protected))  -- "locked" (not the real mt)
```

## کد این جلسه

`code/main.lua` هر دو را با مثال‌های مختلف نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
