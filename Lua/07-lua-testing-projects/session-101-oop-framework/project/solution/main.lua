-- پروژهٔ جلسه ۱۰۳ — Complete OOP Framework Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

local Class = require("class")
local Signal = require("signal")

print("=== Complete OOP Framework ===")

-- Service Locator
local Services = {}
function Services.register(name, service)
  Services[name] = service
end
function Services.get(name)
  return Services[name]
end

-- GameObject base
local GameObject = Class.new()
function GameObject:init(name)
  self.name = name
  self.active = true
  self.children = {}
  self.signals = {}
end
function GameObject:AddChild(child)
  table.insert(self.children, child)
  child.parent = self
end
function GameObject:GetSignal(name)
  if not self.signals[name] then
    self.signals[name] = Signal.new()
  end
  return self.signals[name]
end
function GameObject:Destroy()
  self.active = false
  self:GetSignal("Destroyed"):Fire()
end

-- Component
local Component = Class.new()
function Component:init()
  self.enabled = true
end

-- Usage
local player = GameObject.new("Player")
local health = GameObject.new("Health")
player:AddChild(health)

health:GetSignal("Destroyed"):Connect(function()
  print("Health component destroyed!")
end)

Services.register("Player", player)
print("Player registered: " .. Services.get("Player").name)

print("\nDONE")
