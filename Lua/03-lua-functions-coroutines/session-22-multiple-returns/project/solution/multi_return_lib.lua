-- پروژهٔ جلسه ۲۲ — Multi-Return Library
local lib = {}

lib.divmod = function(a, b)
  return math.floor(a / b), a % b
end

lib.minmax = function(a, b)
  if a < b then return a, b else return b, a end
end

lib.swap = function(a, b)
  return b, a
end

lib.rgb = function()
  return 255, 0, 0
end

lib.count = function(...)
  return select('#', ...)
end

-- تست
local q, r = lib.divmod(17, 5)
print("divmod:", q, r)

local min, max = lib.minmax(3, 7)
print("minmax:", min, max)

local a, b = lib.swap(1, 2)
print("swap:", a, b)

local r1, g, b1 = lib.rgb()
print("rgb:", r1, g, b1)

print("count:", lib.count(1, 2, 3, 4))
