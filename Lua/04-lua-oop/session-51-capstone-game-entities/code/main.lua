-- جلسه ۵۱ — Capstone: Game Entity System

local Entity = {}
Entity.__index = Entity
function Entity.new(x, y)
  return setmetatable({
    x = x or 0, y = y or 0,
    health = 100, maxHealth = 100,
    name = "entity",
    alive = true,
  }, Entity)
end
function Entity:update(dt) end
function Entity:render() return self.name .. " @ (" .. self.x .. "," .. self.y .. ")" end
function Entity:damage(amount)
  self.health = self.health - amount
  if self.health <= 0 then self.alive = false end
end
function Entity:heal(amount)
  self.health = math.min(self.maxHealth, self.health + amount)
end
function Entity:move(dx, dy)
  self.x = self.x + dx
  self.y = self.y + dy
end

local Player = setmetatable({}, {__index = Entity})
Player.__index = Player
function Player.new(x, y)
  local e = Entity.new(x, y)
  e.name = "player"
  e.speed = 100
  e.inventory = {}
  return setmetatable(e, Player)
end
function Player:update(dt)
  -- player input handled externally
end
function Player:render()
  return "[P] " .. self.name .. " HP:" .. self.health .. " @ (" .. self.x .. "," .. self.y .. ")"
end
function Player:addItem(item) table.insert(self.inventory, item) end

local Enemy = setmetatable({}, {__index = Entity})
Enemy.__index = Enemy
function Enemy.new(x, y, damage)
  local e = Entity.new(x, y)
  e.name = "enemy"
  e.attackDamage = damage or 10
  e.speed = 50
  return setmetatable(e, Enemy)
end
function Enemy:update(dt, target)
  if target and target.alive then
    local dx = target.x - self.x
    local dy = target.y - self.y
    local dist = math.sqrt(dx*dx + dy*dy)
    if dist > 0 then
      self.x = self.x + (dx/dist) * self.speed * dt
      self.y = self.y + (dy/dist) * self.speed * dt
    end
    if dist < 30 then
      target:damage(self.attackDamage * dt)
    end
  end
end
function Enemy:render()
  return "[E] " .. self.name .. " HP:" .. self.health .. " @ (" .. self.x .. "," .. self.y .. ")"
end

local NPC = setmetatable({}, {__index = Entity})
NPC.__index = NPC
function NPC.new(x, y, dialogue)
  local e = Entity.new(x, y)
  e.name = "npc"
  e.dialogue = dialogue or "Hello!"
  return setmetatable(e, NPC)
end
function NPC:render()
  return "[N] " .. self.name .. " @ (" .. self.x .. "," .. self.y .. ")"
end
function NPC:interact()
  return self.dialogue
end

print("=== game world ===")
local player = Player.new(0, 0)
player:addItem("sword")
player:addItem("shield")
local enemy = Enemy.new(50, 0, 10)
local npc = NPC.new(10, 10, "Welcome to the village!")
local entities = {player, enemy, npc}

print("initial:")
for _, e in ipairs(entities) do print(" ", e:render()) end

print("\n=== simulation ===")
for i = 1, 5 do
  for _, e in ipairs(entities) do
    if e.update then
      if e == enemy then e:update(0.1, player)
      else e:update(0.1) end
    end
  end
end
for _, e in ipairs(entities) do print(" ", e:render()) end

print("\n=== npc interact ===")
print(npc:interact())

print("\n=== damage ===")
player:damage(30)
print(player:render())
enemy:damage(50)
print(enemy:render())

print("\nSESSION51-OK")
