-- جلسه ۴۸ — Abstract class

print("=== abstract base class ===")
local Shape = {}
Shape.__index = Shape
function Shape.new() error("cannot instantiate abstract class") end
function Shape:area() error("must implement area()") end
function Shape:name() return "shape" end
function Shape:describe()
  return self:name() .. " with area " .. string.format("%.2f", self:area())
end

local Circle = setmetatable({}, {__index = Shape})
Circle.__index = Circle
function Circle.new(r) return setmetatable({r=r}, Circle) end
function Circle:area() return math.pi * self.r^2 end
function Circle:name() return "circle" end

local Square = setmetatable({}, {__index = Shape})
Square.__index = Square
function Square.new(s) return setmetatable({s=s}, Square) end
function Square:area() return self.s^2 end
function Square:name() return "square" end

local Triangle = setmetatable({}, {__index = Shape})
Triangle.__index = Triangle
function Triangle.new(b, h) return setmetatable({b=b, h=h}, Triangle) end
function Triangle:area() return self.b * self.h / 2 end
function Triangle:name() return "triangle" end

local shapes = {Circle.new(5), Square.new(4), Triangle.new(6, 8)}
for _, s in ipairs(shapes) do
  print(s:describe())
end

print("\n=== try to instantiate abstract ===")
local ok, err = pcall(function() Shape.new() end)
print("Shape.new():", ok, err)
local ok2, err2 = pcall(function() return Shape.area({}) end)
print("Shape:area():", ok2, err2)

print("\n=== template method pattern ===")
local Document = {}
Document.__index = Document
function Document.new() error("abstract") end
function Document:header() error("must implement header()") end
function Document:body() error("must implement body()") end
function Document:footer() error("must implement footer()") end
function Document:render()
  return self:header() .. "\n" .. self:body() .. "\n" .. self:footer()
end

local HTML = setmetatable({}, {__index = Document})
HTML.__index = HTML
function HTML.new(title, content)
  return setmetatable({title=title, content=content}, HTML)
end
function HTML:header() return "<html><head><title>" .. self.title .. "</title></head><body>" end
function HTML:body() return "<h1>" .. self.title .. "</h1><p>" .. self.content .. "</p>" end
function HTML:footer() return "</body></html>" end

local MD = setmetatable({}, {__index = Document})
MD.__index = MD
function MD.new(title, content)
  return setmetatable({title=title, content=content}, MD)
end
function MD:header() return "# " .. self.title .. "\n" end
function MD:body() return self.content .. "\n" end
function MD:footer() return "---\n" end

local html = HTML.new("Hello", "World content")
local md = MD.new("Hello", "World content")
print("HTML:")
print(html:render())
print("Markdown:")
print(md:render())

print("\n=== interface contract check ===")
local function checkInterface(obj, methods)
  for _, m in ipairs(methods) do
    if type(obj[m]) ~= "function" then
      return false, "missing method: " .. m
    end
  end
  return true
end
local ok3, err3 = checkInterface(Circle.new(1), {"area", "name", "describe"})
print("Circle implements Shape:", ok3, err3)

print("\nSESSION48-OK")
