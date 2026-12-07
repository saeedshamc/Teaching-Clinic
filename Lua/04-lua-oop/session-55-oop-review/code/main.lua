-- جلسه ۵۵ — OOP Review & Anti-patterns

print("=== Anti-pattern: God object ===")
local GodObject = {}
GodObject.__index = GodObject
function GodObject.new() return setmetatable({}, GodObject) end
function GodObject:save() print("saving...") end
function GodObject:load() print("loading...") end
function GodObject:validate() print("validating...") end
function GodObject:render() print("rendering...") end
function GodObject:calculate() print("calculating...") end
-- مشکل: این کلاس کارهای زیادی انجام می‌دهد

print("\n=== Better: composition ===")
local Storage = {}
Storage.__index = Storage
function Storage.new() return setmetatable({}, Storage) end
function Storage:save(data) print("storage save:", data) end
function Storage:load() return "data" end

local Validator = {}
Validator.__index = Validator
function Validator.new() return setmetatable({}, Validator) end
function Validator:validate(data) print("validator check:", data) end

local Renderer = {}
Renderer.__index = Renderer
function Renderer.new() return setmetatable({}, Renderer) end
function Renderer:render(data) print("renderer:", data) end

local User = {}
User.__index = User
function User.new()
  return setmetatable({
    storage = Storage.new(),
    validator = Validator.new(),
    renderer = Renderer.new(),
  }, User)
end
function User:save()
  self.validator:validate("user data")
  self.storage:save("user data")
end
function User:render()
  self.renderer:render("user data")
end

local u = User.new()
u:save()
u:render()

print("\n=== Anti-pattern: tight coupling ===")
local function tightCoupled()
  local db = require("database")  -- direct dependency
  local logger = require("logger")
  db:save()
  logger:log()
end

print("\n=== Better: dependency injection ===")
local function withDI(db, logger)
  return function()
    db:save()
    logger:log()
  end
end

print("\n=== Best practice: encapsulation ===")
local Counter = {}
Counter.__index = Counter
function Counter.new()
  local count = 0
  return setmetatable({}, {
    __index = function(_, k)
      if k == "increment" then return function() count = count + 1; return count end
      elseif k == "get" then return function() return count end
      end
    end
  })
end
local c = Counter.new()
c.increment(); c.increment()
print("count:", c.get())

print("\n=== Best practice: interface-like ===")
local function processShape(shape)
  -- فقط به interface نیاز دارد، نه concrete type
  return shape:area()
end
local Circle = {}
Circle.__index = Circle
function Circle.new(r) return setmetatable({r=r}, Circle) end
function Circle:area() return math.pi * self.r^2 end
print("circle area:", processShape(Circle.new(5)))

print("\n=== Best practice: factory ===")
local ShapeFactory = {}
ShapeFactory.__index = ShapeFactory
function ShapeFactory.new() return setmetatable({_types={}}, ShapeFactory) end
function ShapeFactory:register(type, constructor)
  self._types[type] = constructor
end
function ShapeFactory:create(type, ...)
  local ctor = self._types[type]
  if not ctor then error("unknown type: " .. type) end
  return ctor(...)
end

local factory = ShapeFactory.new()
factory:register("circle", function(r) return Circle.new(r) end)
local s = factory:create("circle", 10)
print("factory created:", s:area())

print("\nSESSION55-OK")
