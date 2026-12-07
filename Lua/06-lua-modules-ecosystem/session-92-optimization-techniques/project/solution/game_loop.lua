-- game_loop.lua — Optimized Game Loop
local GameLoop = {}
GameLoop.__index = GameLoop

function GameLoop.new()
  -- local caching برای performance
  local floor = math.floor
  local min = math.min
  local max = math.max
  local insert = table.insert
  local remove = table.remove
  
  return setmetatable({
    entities = {},
    pool = {},
    running = false,
    _floor = floor,
    _min = min,
    _max = max,
    _insert = insert,
    _remove = remove,
  }, GameLoop)
end

-- object pool
function GameLoop:getEntity()
  return self._remove(self.pool) or {x=0, y=0, vx=0, vy=0, alive=true}
end

function GameLoop:releaseEntity(e)
  e.x = 0; e.y = 0; e.vx = 0; e.vy = 0; e.alive = false
  self._insert(self.pool, e)
end

function GameLoop:spawn(x, y, vx, vy)
  local e = self:getEntity()
  e.x = x; e.y = y; e.vx = vx; e.vy = vy; e.alive = true
  self._insert(self.entities, e)
end

function GameLoop:update(dt)
  local entities = self.entities
  local min, max = self._min, self._max
  
  for i = #entities, 1, -1 do
    local e = entities[i]
    if not e.alive then
      self._remove(entities, i)
    else
      e.x = e.x + e.vx * dt
      e.y = e.y + e.vy * dt
      e.x = min(max(e.x, 0), 800)
      e.y = min(max(e.y, 0), 600)
    end
  end
end

function GameLoop:render()
  -- در real: draw calls
  local count = 0
  for _, e in ipairs(self.entities) do
    if e.alive then count = count + 1 end
  end
  return count
end

function GameLoop:run(frames, dt)
  dt = dt or 1/60
  for i = 1, frames do
    self:update(dt)
  end
  return self:render()
end

function GameLoop:stats()
  return {
    entities = #self.entities,
    pool = #self.pool,
    alive = self:render(),
  }
end

return GameLoop
