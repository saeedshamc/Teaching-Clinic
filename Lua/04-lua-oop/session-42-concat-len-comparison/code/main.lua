-- جلسه ۴۲ — concat, len, comparison

print("=== __concat ===")
local Name = {}
Name.__index = Name
function Name.new(first, last) return setmetatable({first=first, last=last}, Name) end
Name.__concat = function(a, b)
  if type(a) == "string" then return a .. b.first .. " " .. b.last end
  if type(b) == "string" then return a.first .. " " .. a.last .. b end
  return a.first .. " " .. a.last .. " " .. b.first .. " " .. b.last
end
Name.__tostring = Name.__concat
local n1 = Name.new("Ali", "Ahmadi")
local n2 = Name.new("Sara", "Rezaei")
print("n1 .. n2:", n1 .. n2)
print("'Mr. ' .. n1:", "Mr. " .. n1)
print("n1 .. '!':", n1 .. "!")

print("\n=== __len ===")
local Bag = {}
Bag.__index = Bag
function Bag.new() return setmetatable({_items = {}}, Bag) end
function Bag:add(item) table.insert(self._items, item) end
Bag.__len = function(self) return #self._items end
local bag = Bag.new()
bag:add("apple"); bag:add("banana"); bag:add("cherry")
print("#bag:", #bag)

print("\n=== __eq ===")
local Point = {}
Point.__index = Point
function Point.new(x, y) return setmetatable({x=x, y=y}, Point) end
Point.__eq = function(a, b) return a.x == b.x and a.y == b.y end
local p1 = Point.new(1, 2)
local p2 = Point.new(1, 2)
local p3 = Point.new(3, 4)
print("p1 == p2:", p1 == p2)
print("p1 == p3:", p1 == p3)
print("p1 ~= p3:", p1 ~= p3)

print("\n=== __lt and __le ===")
local Student = {}
Student.__index = Student
function Student.new(name, grade) return setmetatable({name=name, grade=grade}, Student) end
Student.__lt = function(a, b) return a.grade < b.grade end
Student.__le = function(a, b) return a.grade <= b.grade end
local s1 = Student.new("Ali", 90)
local s2 = Student.new("Sara", 85)
local s3 = Student.new("Reza", 90)
print("s1 < s2:", s1 < s2)
print("s2 < s1:", s2 < s1)
print("s1 <= s3:", s1 <= s3)
print("s1 < s3:", s1 < s3)

print("\n=== sort with __lt ===")
local students = {s1, s2, s3}
table.sort(students, function(a, b) return a.grade > b.grade end)
for _, s in ipairs(students) do
  print(s.name, s.grade)
end

print("\nSESSION42-OK")
