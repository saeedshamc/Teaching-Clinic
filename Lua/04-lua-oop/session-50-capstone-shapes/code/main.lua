-- جلسه ۵۰ — Capstone: Shape Hierarchy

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

local Circle = setmetatable({}, {__index = Shape})
Circle.__index = Circle
function Circle.new(cx, cy, r)
  return setmetatable({cx=cx, cy=cy, r=r}, Circle)
end
function Circle:area() return math.pi * self.r^2 end
function Circle:perimeter() return 2 * math.pi * self.r end
function Circle:name() return "circle" end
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
function Rectangle:contains(px, py)
  return px >= self.x and px <= self.x + self.w and py >= self.y and py <= self.y + self.h
end

local Triangle = setmetatable({}, {__index = Shape})
Triangle.__index = Triangle
function Triangle.new(x1, y1, x2, y2, x3, y3)
  return setmetatable({x1=x1,y1=y1,x2=x2,y2=y2,x3=x3,y3=y3}, Triangle)
end
function Triangle:area()
  return math.abs((self.x2-self.x1)*(self.y3-self.y1) - (self.x3-self.x1)*(self.y2-self.y1)) / 2
end
function Triangle:perimeter()
  local a = math.sqrt((self.x2-self.x1)^2 + (self.y2-self.y1)^2)
  local b = math.sqrt((self.x3-self.x2)^2 + (self.y3-self.y2)^2)
  local c = math.sqrt((self.x1-self.x3)^2 + (self.y1-self.y3)^2)
  return a + b + c
end
function Triangle:name() return "triangle" end
function Triangle:contains(px, py)
  local function sign(p1x,p1y,p2x,p2y,qx,qy)
    return (qx-p2x)*(p1y-p2y)-(p2x-p1x)*(qy-p2y)
  end
  local d1 = sign(px,py,self.x1,self.y1,self.x2,self.y2)
  local d2 = sign(px,py,self.x2,self.y2,self.x3,self.y3)
  local d3 = sign(px,py,self.x3,self.y3,self.x1,self.y1)
  local has_neg = (d1<0) or (d2<0) or (d3<0)
  local has_pos = (d1>0) or (d2>0) or (d3>0)
  return not (has_neg and has_pos)
end

print("=== shapes ===")
local shapes = {
  Circle.new(0, 0, 5),
  Rectangle.new(0, 0, 4, 3),
  Triangle.new(0,0, 4,0, 0,3),
}
for _, s in ipairs(shapes) do
  print(s:describe())
end

print("=== contains ===")
local c = Circle.new(0, 0, 5)
print("circle contains (3,4):", c:contains(3, 4))
print("circle contains (10,10):", c:contains(10, 10))
local r = Rectangle.new(0, 0, 4, 3)
print("rect contains (2,1):", r:contains(2, 1))
print("rect contains (5,1):", r:contains(5, 1))

print("=== sorting by area ===")
table.sort(shapes, function(a, b) return a:area() < b:area() end)
for _, s in ipairs(shapes) do print(s:describe()) end

print("=== polymorphic operations ===")
local function totalArea(shapes)
  local total = 0
  for _, s in ipairs(shapes) do total = total + s:area() end
  return total
end
print("total area:", string.format("%.2f", totalArea(shapes)))

print("=== CompoundShape ===")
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
function Compound:contains(x, y)
  for _, s in ipairs(self._shapes) do
    if s:contains(x, y) then return true end
  end
  return false
end
function Compound:describe()
  return "compound of " .. #self._shapes .. " shapes"
end

local compound = Compound.new(shapes)
print(compound:describe())
print("compound area:", string.format("%.2f", compound:area()))
print("compound contains (1,1):", compound:contains(1, 1))

print("SESSION50-OK")
