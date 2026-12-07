# جلسه ۴۵ — Inheritance با metatable

## اهداف یادگیری
- ارث‌بری با `__index` chain
- `super` calls
- method overriding
- multiple levels of inheritance

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۴۴

## ارث‌بری در Lua

```lua
local Animal = {}
Animal.__index = Animal
function Animal.new(name) return setmetatable({name=name}, Animal) end
function Animal:speak() return "..." end

local Dog = setmetatable({}, {__index = Animal})
Dog.__index = Dog
function Dog.new(name) return setmetatable({name=name}, Dog) end
function Dog:speak() return "Woof!" end
```

## نکات

- `Dog` به‌عنوان metatable برای instanceها استفاده می‌شود
- `Dog` خودش `__index = Animal` دارد → chain lookup
- constructor باید برای هر کلاس جدا تعریف شود

## کد این جلسه

`code/main.lua` چند level inheritance را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
