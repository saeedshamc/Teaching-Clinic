local ECS = {}
ECS.__index = ECS

function ECS.new()
  return setmetatable({_entities = {}, _nextId = 1, _systems = {}}, ECS)
end

function ECS:createEntity()
  local id = self._nextId
  self._nextId = self._nextId + 1
  self._entities[id] = {id = id, components = {}}
  return id
end

function ECS:addComponent(entityId, compName, data)
  self._entities[entityId].components[compName] = data
end

function ECS:getComponent(entityId, compName)
  return self._entities[entityId].components[compName]
end

function ECS:addSystem(name, fn)
  self._systems[name] = fn
end

function ECS:update(dt)
  for _, sys in pairs(self._systems) do
    for _, entity in pairs(self._entities) do
      sys(entity, dt)
    end
  end
end

-- تست
local ecs = ECS.new()
local e1 = ecs:createEntity()
ecs:addComponent(e1, "position", {x=0, y=0})
ecs:addComponent(e1, "velocity", {vx=1, vy=2})

ecs:addSystem("movement", function(entity, dt)
  local pos = entity.components.position
  local vel = entity.components.velocity
  if pos and vel then
    pos.x = pos.x + vel.vx * dt
    pos.y = pos.y + vel.vy * dt
  end
end)

ecs:update(0.1)
ecs:update(0.1)
local pos = ecs:getComponent(e1, "position")
print("position:", pos.x, pos.y)
print("DONE")
