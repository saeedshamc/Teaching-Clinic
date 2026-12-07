-- جلسه ۱۰۳ — OOP Framework Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

print("=== OOP Framework Demo ===")

local Class = require("class")
local Signal = require("signal")

-- === تعریف کلاس‌ها ===
local Entity = Class.new()
function Entity:init(name)
  self.name = name
  self.health = 100
end
function Entity:takeDamage(amount)
  self.health = self.health - amount
  self.damaged:Fire(amount)
end

-- inheritance
local Player = Class.new(Entity)
function Player:init(name)
  Entity.init(self, name)
  self.level = 1
  self.inventory = {}
end
function Player:addItem(item)
  table.insert(self.inventory, item)
  print(string.format("%s picked up %s", self.name, item))
end

-- signals
local p = Player.new("Hero")
p.damaged = Signal.new()
p.damaged:Connect(function(amount)
  print(string.format("  %s took %d damage! HP=%d", p.name, amount, p.health))
end)

p:takeDamage(25)
p:addItem("Sword")
p:addItem("Shield")

-- polymorphism
local Enemy = Class.new(Entity)
function Enemy:init(name, damage)
  Entity.init(self, name)
  self.damage = damage
end
function Enemy:attack(target)
  print(string.format("%s attacks %s for %d", self.name, target.name, self.damage))
  target:takeDamage(self.damage)
end

local e = Enemy.new("Goblin", 15)
e:attack(p)

print("\n=== Inheritance Check ===")
print("Player is Entity: " .. tostring(Class.isA(p, Entity)))
print("Player is Player: " .. tostring(Class.isA(p, Player)))
print("Player is Enemy: " .. tostring(Class.isA(p, Enemy)))

print("\nSESSION103-OK")
