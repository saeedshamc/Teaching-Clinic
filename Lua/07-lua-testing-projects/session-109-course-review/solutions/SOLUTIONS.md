# پاسخ تمرین‌های جلسهٔ مرور

## آسان
```lua
-- complex table
local person = {
  name = "Ali",
  age = 30,
  address = {
    street = "Main St",
    city = "Tehran"
  },
  hobbies = {"coding", "gaming"}
}
```

### ۲. Inheritance
```lua
local Animal = {}
Animal.__index = Animal
function Animal.new(name) return setmetatable({name=name}, Animal) end

local Dog = setmetatable({}, {__index=Animal})
Dog.__index = Dog
function Dog.new(name) 
  local self = Animal.new(name)
  setmetatable(self, Dog)
  return self
end
function Dog:bark() return "Woof!" end
```

## سخت
```lua
-- mini framework
local Class = require("class")
local Signal = require("signal")

local Component = Class.new()
function Component:init() self.enabled = true end

local GameObject = Class.new()
function GameObject:init(name)
  self.name = name
  self.components = {}
  self.signals = {}
end
function GameObject:addComponent(comp) table.insert(self.components, comp) end
function GameObject:getSignal(name)
  if not self.signals[name] then self.signals[name] = Signal.new() end
  return self.signals[name]
end
```
