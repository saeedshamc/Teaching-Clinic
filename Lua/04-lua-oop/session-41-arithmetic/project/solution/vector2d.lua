local Vec2 = {}
Vec2.__index = Vec2

function Vec2.new(x, y) return setmetatable({x=x or 0, y=y or 0}, Vec2) end

Vec2.__add = function(a, b) return Vec2.new(a.x + b.x, a.y + b.y) end
Vec2.__sub = function(a, b) return Vec2.new(a.x - b.x, a.y - b.y) end
Vec2.__mul = function(a, s)
  if type(s) == "number" then return Vec2.new(a.x*s, a.y*s) end
  return Vec2.new(a.x*s.x, a.y*s.y)
end
Vec2.__div = function(a, s) return Vec2.new(a.x/s, a.y/s) end
Vec2.__unm = function(a) return Vec2.new(-a.x, -a.y) end
Vec2.__eq = function(a, b) return a.x == b.x and a.y == b.y end
Vec2.__tostring = function(self) return "(" .. self.x .. "," .. self.y .. ")" end

function Vec2:magnitude() return math.sqrt(self.x^2 + self.y^2) end
function Vec2:dot(other) return self.x*other.x + self.y*other.y end
function Vec2:normalize()
  local m = self:magnitude()
  if m == 0 then return Vec2.new(0,0) end
  return Vec2.new(self.x/m, self.y/m)
end

local a = Vec2.new(3, 4)
local b = Vec2.new(1, 2)
print("a+b:", a+b)
print("a-b:", a-b)
print("a*2:", a*2)
print("a/2:", a/2)
print("|a|:", a:magnitude())
print("a·b:", a:dot(b))
print("a==b:", a == b)
print("normalize:", a:normalize())
print("DONE")
