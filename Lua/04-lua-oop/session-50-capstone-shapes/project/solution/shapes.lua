-- پروژهٔ جلسه ۵۰ — Shape Hierarchy کامل
local Shape = {}
Shape.__index = Shape
function Shape.new() error("abstract") end
function Shape:area() error("must implement") end
function Shape:perimeter() error("must implement") end
function Shape:name() return "shape" end
function Shape:contains(x, y) return false end
function Shape:describe()
  return self:name() .. " area=" .. string.format("%.2f", self:area())
end
Shape.__tostring = Shape.describe
Shape.__eq = function(a, b)
  return type(a) == type(b) and a:name() == b:name()
end
-- metamethods در Lua از __index chain پیروی نمی‌کنند — باید روی هر کلاس کپی شوند
local function inheritMt(cls)
  for _, ev in ipairs({"__eq", "__lt", "__le", "__tostring"}) do
    if Shape[ev] and not rawget(cls, ev) then cls[ev] = Shape[ev] end
  end
end

local Circle = setmetatable({}, {__index = Shape})
Circle.__index = Circle
function Circle.new(cx, cy, r)
  return setmetatable({cx=cx, cy=cy, r=r}, Circle)
end
function Circle:area() return math.pi * self.r^2 end
function Circle:perimeter() return 2 * math.pi * self.r end
function Circle:name() return "circle" end
inheritMt(Circle)
function Circle:contains(x, y)
  return (x - self.cx)^2 + (y - self.cy)^2 <= self.r^2
end

local Rectangle = setmetatable({}, {__index = Shape})
Rectangle.__index = Rectangle
function Rectangle.new(x, y, w, h)
  return setmetatable({x=x, y=y, w=w, h=h}, Rectangle)
end
function Rectangle:area() return self.w * self.h end
function Rectangle:perimeter() return 2 * (self.w + self.h) end
function Rectangle:name() return "rectangle" end
inheritMt(Rectangle)
function Rectangle:contains(px, py)
  return px >= self.x and px <= self.x + self.w and py >= self.y and py <= self.y + self.h
end

local Compound = setmetatable({}, {__index = Shape})
Compound.__index = Compound
function Compound.new(shapes)
  return setmetatable({_shapes = shapes}, Compound)
end
function Compound:area()
  local total = 0
  for _, s in ipairs(self._shapes) do total = total + s:area() end
  return total
end
function Compound:perimeter()
  local total = 0
  for _, s in ipairs(self._shapes) do total = total + s:perimeter() end
  return total
end
function Compound:name() return "compound" end
inheritMt(Compound)
function Compound:contains(x, y)
  for _, s in ipairs(self._shapes) do
    if s:contains(x, y) then return true end
  end
  return false
end
function Compound:describe()
  return "compound of " .. #self._shapes .. " shapes"
end

-- تست
local shapes = {
  Circle.new(0, 0, 5),
  Rectangle.new(0, 0, 4, 3),
}
for _, s in ipairs(shapes) do print(s:describe()) end
local compound = Compound.new(shapes)
print(compound:describe())
print("compound contains (1,1):", compound:contains(1, 1))
print("c1 == c2:", Circle.new(0,0,5) == Circle.new(0,0,5))
print("DONE")
