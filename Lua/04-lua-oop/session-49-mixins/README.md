# جلسه ۴۹ — Multiple inheritance (Mixin)

## اهداف یادگیری
- mixin pattern در Lua
- multiple inheritance simulation
- composition over inheritance
- method resolution order

## پیش‌نیازها
- جلسه‌های ۳۶ تا ۴۸

## Mixin در Lua

```lua
local function Mixin(target, source)
  for k, v in pairs(source) do
    target[k] = v
  end
  return target
end

local Walkable = {walk = function(self) return "walking" end}
local Swimmable = {swim = function(self) return "swimming" end}
local Flyable = {fly = function(self) return "flying" end}

local Duck = Mixin(Mixin(Mixin({}, Walkable), Swimmable), Flyable)
print(Duck:walk())
print(Duck:swim())
print(Duck:fly())
```

## Composition vs Inheritance

- **Inheritance:** is-a relationship
- **Composition/Mixin:** has-a capabilities

## کد این جلسه

`code/main.lua` چند mixin pattern را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
