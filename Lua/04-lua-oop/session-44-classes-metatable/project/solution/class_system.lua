-- پروژهٔ جلسه ۴۴ — Class System
-- Class(name, parent) → callable class
-- obj = ClassName(...) → instance
-- ClassName.method = function(self, ...) ... end → instance method

local function Class(name, parent)
  local cls = {_name = name or "Class"}
  cls.__index = cls  -- instance → class lookup
  return setmetatable(cls, {
    __index = parent,  -- class → parent class lookup (nil for root)
    __call = function(self, ...)
      local obj = setmetatable({}, self)
      local c = self
      while c do
        local init = rawget(c, "__init")
        if init then init(obj, ...); break end
        local cmt = getmetatable(c)
        c = cmt and cmt.__index
      end
      return obj
    end
  })
end

local function super(self, method, ...)
  local cls = getmetatable(self)
  local pmt = cls and getmetatable(cls)
  local parent = pmt and pmt.__index
  if parent and parent[method] then
    return parent[method](self, ...)
  end
end

-- تست
local Animal = Class("Animal")
Animal.__init = function(self, name) self.name = name end
Animal.speak = function(self) return "..." end
Animal.describe = function(self) return self.name .. " says " .. self:speak() end

local Dog = Class("Dog", Animal)
Dog.speak = function(self) return "Woof!" end

local Cat = Class("Cat", Animal)
Cat.speak = function(self)
  return super(self, "speak") .. " (meow)"
end

local a = Animal("Generic")
local d = Dog("Rex")
local c = Cat("Tom")
print(a:describe())
print(d:describe())
print(c:describe())
print("DONE")
