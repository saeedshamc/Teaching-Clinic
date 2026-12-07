-- پروژهٔ جلسه ۵۱ — Mini Game Engine
local Entity = {}
Entity.__index = Entity
function Entity.new(name)
  return setmetatable({
    name = name, x = 0, y = 0, vx = 0, vy = 0,
    width = 10, height = 10, alive = true,
    components = {},
  }, Entity)
end
function Entity:update(dt) self.x = self.x + self.vx * dt; self.y = self.y + self.vy * dt end
function Entity:render() return self.name .. " @ " .. self.x .. "," .. self.y end
function Entity:addComponent(name, data) self.components[name] = data end

local Player = setmetatable({}, {__index = Entity})
Player.__index = Player
function Player.new(x, y)
  local e = Entity.new("player")
  e.x, e.y = x, y
  return setmetatable(e, Player)
end
function Player:update(dt, input)
  Entity.update(self, dt)
  if input.left then self.vx = -100 elseif input.right then self.vx = 100 else self.vx = 0 end
  if input.up then self.vy = -100 elseif input.down then self.vy = 100 else self.vy = 0 end
end

local Coin = setmetatable({}, {__index = Entity})
Coin.__index = Coin
function Coin.new(x, y)
  local e = Entity.new("coin")
  e.x, e.y = x, y
  e.width, e.height = 5, 5
  return setmetatable(e, Coin)
end

local Game = {}
Game.__index = Game
function Game.new()
  return setmetatable({
    entities = {}, score = 0, time = 0,
  }, Game)
end
function Game:add(e) table.insert(self.entities, e) end
function Game:update(dt, input)
  self.time = self.time + dt
  for i = #self.entities, 1, -1 do
    local e = self.entities[i]
    e:update(dt, input)
    if not e.alive then table.remove(self.entities, i) end
  end
  -- collision: player vs coins
  local player = nil
  for _, e in ipairs(self.entities) do
    if e.name == "player" then player = e end
  end
  if player then
    for i = #self.entities, 1, -1 do
      local e = self.entities[i]
      if e.name == "coin" then
        local dx = math.abs(player.x - e.x)
        local dy = math.abs(player.y - e.y)
        if dx < player.width and dy < player.height then
          e.alive = false
          self.score = self.score + 1
        end
      end
    end
  end
end
function Game:render()
  print("score:", self.score, "time:", string.format("%.1f", self.time))
  for _, e in ipairs(self.entities) do print(" ", e:render()) end
end

-- تست
local game = Game.new()
local player = Player.new(0, 0)
game:add(player)
for i = 1, 3 do game:add(Coin.new(i * 10, 0)) end

local input = {left=false, right=false, up=false, down=false}
for frame = 1, 60 do
  if frame == 10 then input.right = true end
  if frame == 30 then input.right = false end
  game:update(1/60, input)
end
game:render()
print("DONE")
