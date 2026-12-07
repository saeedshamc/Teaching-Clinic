-- جلسه ۴۵ — Inheritance

print("=== basic inheritance ===")
local Animal = {}
Animal.__index = Animal
function Animal.new(name) return setmetatable({name=name}, Animal) end
function Animal:speak() return "..." end
function Animal:describe() return self.name .. " says " .. self:speak() end

local Dog = setmetatable({}, {__index = Animal})
Dog.__index = Dog
function Dog.new(name) return setmetatable({name=name}, Dog) end
function Dog:speak() return "Woof!" end

local Cat = setmetatable({}, {__index = Animal})
Cat.__index = Cat
function Cat.new(name) return setmetatable({name=name}, Cat) end
function Cat:speak() return "Meow!" end

local animals = {Dog.new("Rex"), Cat.new("Tom"), Animal.new("Generic")}
for _, a in ipairs(animals) do
  print(a:describe())
end

print("\n=== multi-level inheritance ===")
local Mammal = setmetatable({}, {__index = Animal})
Mammal.__index = Mammal
function Mammal.new(name) return setmetatable({name=name}, Mammal) end
function Mammal:speak() return "mammal sound" end

local Dog2 = setmetatable({}, {__index = Mammal})
Dog2.__index = Dog2
function Dog2.new(name) return setmetatable({name=name}, Dog2) end
function Dog2:speak() return "Woof woof!" end
function Dog2:fetch() return "fetching..." end

local d = Dog2.new("Buddy")
print(d:describe())
print(d:fetch())

print("\n=== super call ===")
local Vehicle = {}
Vehicle.__index = Vehicle
function Vehicle.new(brand) return setmetatable({brand=brand}, Vehicle) end
function Vehicle:start() return self.brand .. " starting..." end

local Car = setmetatable({}, {__index = Vehicle})
Car.__index = Car
function Car.new(brand) return setmetatable({brand=brand, wheels=4}, Car) end
function Car:start()
  return Vehicle.start(self) .. " vroom!"
end
function Car:drive() return "driving " .. self.brand end

local car = Car.new("Toyota")
print(car:start())
print(car:drive())

print("\n=== instanceof در chain ===")
local function isinstance(obj, class)
  local cls = getmetatable(obj)
  while cls do
    if cls == class then return true end
    local cmt = getmetatable(cls)
    cls = cmt and cmt.__index
  end
  return false
end
print("d is Dog2:", isinstance(d, Dog2))
print("d is Mammal:", isinstance(d, Mammal))
print("d is Animal:", isinstance(d, Animal))
print("car is Vehicle:", isinstance(car, Vehicle))

print("\n=== method overriding ===")
local Shape = {}
Shape.__index = Shape
function Shape.new() return setmetatable({}, Shape) end
function Shape:area() return 0 end
function Shape:name() return "shape" end

local Circle = setmetatable({}, {__index = Shape})
Circle.__index = Circle
function Circle.new(r) return setmetatable({r=r}, Circle) end
function Circle:area() return math.pi * self.r^2 end
function Circle:name() return "circle" end

local Rect = setmetatable({}, {__index = Shape})
Rect.__index = Rect
function Rect.new(w, h) return setmetatable({w=w, h=h}, Rect) end
function Rect:area() return self.w * self.h end
function Rect:name() return "rect" end

local shapes = {Circle.new(5), Rect.new(3, 4), Shape.new()}
for _, s in ipairs(shapes) do
  print(s:name(), "area:", string.format("%.2f", s:area()))
end

print("\nSESSION45-OK")
