local Comparable = {}
Comparable.__index = Comparable

function Comparable.new(criteria)
  return setmetatable({
    _criteria = criteria,
    _data = {},
  }, Comparable)
end

function Comparable:with(key, value)
  self._data[key] = value
  return self
end

Comparable.__lt = function(a, b)
  for _, key in ipairs(a._criteria) do
    local av, bv = a._data[key], b._data[key]
    if av ~= bv then return av < bv end
  end
  return false
end

Comparable.__le = function(a, b)
  return a < b or a == b
end

Comparable.__eq = function(a, b)
  for k, v in pairs(a._data) do
    if b._data[k] ~= v then return false end
  end
  return true
end

-- تست
local c1 = Comparable.new({"grade", "name"}):with("grade", 90):with("name", "Ali")
local c2 = Comparable.new({"grade", "name"}):with("grade", 85):with("name", "Sara")
local c3 = Comparable.new({"grade", "name"}):with("grade", 90):with("name", "Reza")

print("c1 < c2:", c1 < c2)
print("c1 < c3:", c1 < c3)
print("c1 <= c3:", c1 <= c3)

local list = {c1, c2, c3}
table.sort(list)
for _, c in ipairs(list) do
  print(c._data.name, c._data.grade)
end
print("DONE")
