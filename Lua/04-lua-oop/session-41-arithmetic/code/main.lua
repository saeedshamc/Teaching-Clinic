-- جلسه ۴۱ — arithmetic metamethods

print("=== Vector با __add/__sub ===")
local Vec = {}
Vec.__index = Vec
function Vec.new(x, y) return setmetatable({x=x, y=y}, Vec) end
Vec.__add = function(a, b) return Vec.new(a.x + b.x, a.y + b.y) end
Vec.__sub = function(a, b) return Vec.new(a.x - b.x, a.y - b.y) end
Vec.__mul = function(a, s) return Vec.new(a.x * s, a.y * s) end
Vec.__tostring = function(self) return "(" .. self.x .. "," .. self.y .. ")" end

local v1 = Vec.new(1, 2)
local v2 = Vec.new(3, 4)
print("v1+v2:", v1 + v2)
print("v1-v2:", v1 - v2)
print("v1*2:", v1 * 2)

print("\n=== Complex number ===")
local Complex = {}
Complex.__index = Complex
function Complex.new(r, i) return setmetatable({r=r, i=i}, Complex) end
Complex.__add = function(a, b)
  local br, bi = b.r or b, b.i or 0
  return Complex.new(a.r + br, a.i + bi)
end
Complex.__mul = function(a, b)
  local br, bi = b.r or b, b.i or 0
  return Complex.new(a.r*br - a.i*bi, a.r*bi + a.i*br)
end
Complex.__tostring = function(self)
  return self.r .. (self.i >= 0 and "+" or "") .. self.i .. "i"
end
local c1 = Complex.new(1, 2)
local c2 = Complex.new(3, 4)
print("c1+c2:", c1 + c2)
print("c1*c2:", c1 * c2)

print("\n=== Money type ===")
local Money = {}
Money.__index = Money
function Money.new(cents) return setmetatable({cents=cents or 0}, Money) end
Money.__add = function(a, b) return Money.new(a.cents + b.cents) end
Money.__sub = function(a, b) return Money.new(a.cents - b.cents) end
Money.__tostring = function(self)
  local d = math.floor(self.cents / 100)
  local c = self.cents % 100
  return string.format("$%d.%02d", d, c)
end
local m1 = Money.new(1000)
local m2 = Money.new(250)
print("m1+m2:", m1 + m2)
print("m1-m2:", m1 - m2)

print("\n=== __unm ===")
local Neg = {}
Neg.__index = Neg
function Neg.new(v) return setmetatable({v=v}, Neg) end
Neg.__unm = function(a) return Neg.new(-a.v) end
Neg.__tostring = function(self) return "Neg(" .. self.v .. ")" end
print("-Neg(5):", -Neg.new(5))

print("\n=== mixed types ===")
local Scale = {}
Scale.__index = Scale
function Scale.new(x) return setmetatable({x=x}, Scale) end
Scale.__add = function(a, b)
  if type(a) == "number" then return Scale.new(a + b.x)
  elseif type(b) == "number" then return Scale.new(a.x + b)
  end
end
Scale.__tostring = function(self) return "Scale(" .. self.x .. ")" end
print("Scale(5)+3:", Scale.new(5) + 3)
print("3+Scale(5):", 3 + Scale.new(5))

print("\nSESSION41-OK")
