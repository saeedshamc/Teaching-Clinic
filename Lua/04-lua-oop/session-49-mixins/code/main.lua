-- جلسه ۴۹ — Mixins

print("=== basic mixin ===")
local function Mixin(target, source)
  for k, v in pairs(source) do
    target[k] = v
  end
  return target
end

local Walkable = {walk = function(self) return self.name .. " walks" end}
local Swimmable = {swim = function(self) return self.name .. " swims" end}
local Flyable = {fly = function(self) return self.name .. " flies" end}

local Duck = setmetatable({name="Duck"}, {__index = function(t, k)
  if Walkable[k] then return Walkable[k] end
  if Swimmable[k] then return Swimmable[k] end
  if Flyable[k] then return Flyable[k] end
end})
print(Duck:walk())
print(Duck:swim())
print(Duck:fly())

print("\n=== mixin با class ===")
local Animal = {}
Animal.__index = Animal
function Animal.new(name) return setmetatable({name=name}, Animal) end
function Animal:speak() return self.name .. " makes sound" end

local function applyMixins(cls, ...)
  for _, mixin in ipairs({...}) do
    for k, v in pairs(mixin) do
      cls[k] = v
    end
  end
  return cls
end

local Dog = setmetatable({}, {__index = Animal})
Dog.__index = Dog
function Dog.new(name) return setmetatable({name=name}, Dog) end
function Dog:speak() return self.name .. " barks" end

applyMixins(Dog, {
  fetch = function(self) return self.name .. " fetches" end,
  guard = function(self) return self.name .. " guards" end,
})

local d = Dog.new("Rex")
print(d:speak())
print(d:fetch())
print(d:guard())

print("\n=== capability mixins ===")
local Serializable = {
  serialize = function(self)
    local parts = {}
    for k, v in pairs(self) do
      if type(v) ~= "function" and type(v) ~= "table" then
        table.insert(parts, k .. "=" .. tostring(v))
      end
    end
    return table.concat(parts, ",")
  end
}

local Comparable = {
  equals = function(self, other)
    return self.id == other.id
  end,
  lessThan = function(self, other)
    return self.id < other.id
  end
}

local User = {}
User.__index = User
function User.new(id, name)
  return setmetatable({id=id, name=name}, User)
end
applyMixins(User, Serializable, Comparable)

local u1 = User.new(1, "Ali")
local u2 = User.new(2, "Sara")
print("u1:", u1:serialize())
print("u1 == u2:", u1:equals(u2))
print("u1 < u2:", u1:lessThan(u2))

print("\n=== conditional mixin ===")
local function makeAnimal(caps)
  local cls = {name = "animal"}
  cls.__index = cls
  for _, cap in ipairs(caps) do
    if cap == "walk" then cls.walk = function(self) return "walk" end
    elseif cap == "swim" then cls.swim = function(self) return "swim" end
    elseif cap == "fly" then cls.fly = function(self) return "fly" end
    end
  end
  return cls
end

local Frog = makeAnimal({"walk", "swim"})
local Bird = makeAnimal({"walk", "fly"})
local Fish = makeAnimal({"swim"})

print("Frog:", pcall(function() return Frog.walk({}) end))
print("Bird:", pcall(function() return Bird.fly({}) end))
print("Fish swim:", pcall(function() return Fish.swim({}) end))
print("Fish walk:", pcall(function() return Fish.walk({}) end))

print("\nSESSION49-OK")
