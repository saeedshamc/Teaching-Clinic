-- پروژهٔ جلسهٔ مرور — Mini Framework Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

print("=== Mini Framework Demo ===")

-- Simple class system
local Class = {}
Class.__index = Class

function Class.new(super)
  local cls = {}
  cls.__index = cls
  cls._super = super
  
  if super then
    setmetatable(cls, {__index = super})
  end
  
  function cls.new(...)
    local instance = setmetatable({}, cls)
    if instance.init then instance:init(...) end
    return instance
  end
  
  return cls
end

-- Signal system
local Signal = {}
Signal.__index = Signal

function Signal.new()
  return setmetatable({handlers={}}, Signal)
end

function Signal:Connect(fn)
  table.insert(self.handlers, fn)
end

function Signal:Fire(...)
  for _, fn in ipairs(self.handlers) do
    fn(...)
  end
end

-- Component system
local Component = Class.new()
function Component:init()
  self.enabled = true
end

local Transform = Class.new(Component)
function Transform:init(x, y)
  Component.init(self)
  self.x = x or 0
  self.y = y or 0
end

local Sprite = Class.new(Component)
function Sprite:init(image)
  Component.init(self)
  self.image = image
end

-- GameObject
local GameObject = Class.new()
function GameObject:init(name)
  self.name = name
  self.components = {}
  self.signals = {}
  self.children = {}
end

function GameObject:addComponent(comp)
  table.insert(self.components, comp)
  if comp.init then comp:init() end
end

function GameObject:getSignal(name)
  if not self.signals[name] then
    self.signals[name] = Signal.new()
  end
  return self.signals[name]
end

function GameObject:addChild(child)
  table.insert(self.children, child)
  child.parent = self
end

-- Usage
local player = GameObject.new("Player")
player:addComponent(Transform.new(100, 100))
player:addComponent(Sprite.new("player.png"))

local health = GameObject.new("Health")
health:addComponent(Transform.new(0, 0))
player:addChild(health)

player:getSignal("Damaged"):Connect(function(amount)
  print("Player took " .. amount .. " damage!")
end)

player:getSignal("Damaged"):Fire(25)

print("Player components: " .. #player.components)
print("Player children: " .. #player.children)

print("\n=== Framework Demo Complete ===")
print("SESSION-REVIEW-OK")
