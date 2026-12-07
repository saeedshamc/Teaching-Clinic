-- جلسه ۴۴ — classes with metatable

print("=== basic class ===")
local Point = {}
Point.__index = Point
function Point.new(x, y)
  return setmetatable({x=x or 0, y=y or 0}, Point)
end
function Point:distance(other)
  return math.sqrt((self.x - other.x)^2 + (self.y - other.y)^2)
end
function Point:__tostring()
  return "(" .. self.x .. "," .. self.y .. ")"
end
local p1 = Point.new(0, 0)
local p2 = Point.new(3, 4)
print("p1:", p1)
print("distance:", p1:distance(p2))

print("")
print("=== class با private fields ===")
local Account = {}
Account.__index = Account
function Account.new(id, balance)
  local self = setmetatable({id = id, _balance = balance or 0}, {
    __index = Account,
    __newindex = function(t, k, v)
      if k == "_balance" or k == "balance" then
        error("balance is private - use deposit/withdraw")
      end
      rawset(t, k, v)
    end
  })
  return self
end
function Account:deposit(amount) self._balance = self._balance + amount end
function Account:withdraw(amount)
  if amount > self._balance then error("insufficient funds") end
  self._balance = self._balance - amount
end
function Account:getBalance() return self._balance end

local acc = Account.new(1, 100)
print("balance:", acc:getBalance())
acc:deposit(50)
print("after deposit:", acc:getBalance())
acc:withdraw(30)
print("after withdraw:", acc:getBalance())

print("\n=== class hierarchy-ready ===")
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

local dog = Dog.new("Rex")
local cat = Cat.new("Tom")
print(dog:describe())
print(cat:describe())

print("\n=== class با static methods ===")
local Math2 = {}
Math2.__index = Math2
function Math2.add(a, b) return a + b end
function Math2.mul(a, b) return a * b end
Math2.PI = math.pi
print("Math2.add(2,3):", Math2.add(2, 3))
print("Math2.PI:", Math2.PI)

print("\n=== instanceof check ===")
local function isinstance(obj, class)
  local cls = getmetatable(obj)
  while cls do
    if cls == class then return true end
    local cmt = getmetatable(cls)
    cls = cmt and cmt.__index
  end
  return false
end
print("dog is Animal:", isinstance(dog, Animal))
print("dog is Dog:", isinstance(dog, Dog))
print("cat is Dog:", isinstance(cat, Dog))

print("\nSESSION44-OK")
