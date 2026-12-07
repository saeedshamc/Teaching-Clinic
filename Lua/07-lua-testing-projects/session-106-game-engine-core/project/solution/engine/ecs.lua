-- engine/ecs.lua — Entity Component System
local ECS = {}
ECS.__index = ECS

function ECS.new()
  return setmetatable({
    nextId = 1,
  }, ECS)
end

-- === Entity ===
local Entity = {}
Entity.__index = Entity

function Entity.new(id, name)
  return setmetatable({
    id = id,
    name = name or ("Entity" .. id),
    components = {},
    tags = {},
    active = true,
  }, Entity)
end

function Entity:addComponent(name, data)
  self.components[name] = data or {}
  return self.components[name]
end

function Entity:getComponent(name)
  return self.components[name]
end

function Entity:hasComponent(name)
  return self.components[name] ~= nil
end

function Entity:removeComponent(name)
  self.components[name] = nil
end

function Entity:addTag(tag)
  self.tags[tag] = true
end

function Entity:hasTag(tag)
  return self.tags[tag] == true
end

function Entity:update(dt)
  -- component update hooks
  for name, comp in pairs(self.components) do
    if type(comp) == "table" and comp.update then
      comp:update(dt)
    end
  end
end

function Entity:destroy()
  self.active = false
end

-- === World ===
local World = {}
World.__index = World

function World.new()
  return setmetatable({
    entities = {},
    nextId = 1,
  }, World)
end

function World:createEntity(name)
  local entity = Entity.new(self.nextId, name)
  self.nextId = self.nextId + 1
  table.insert(self.entities, entity)
  return entity
end

function World:getEntity(name)
  for _, e in ipairs(self.entities) do
    if e.name == name then return e end
  end
  return nil
end

function World:getEntitiesWith(component)
  local result = {}
  for _, e in ipairs(self.entities) do
    if e:hasComponent(component) then
      table.insert(result, e)
    end
  end
  return result
end

function World:destroyEntity(entity)
  for i, e in ipairs(self.entities) do
    if e == entity then
      table.remove(self.entities, i)
      break
    end
  end
end

function World:update(dt)
  for _, e in ipairs(self.entities) do
    if e.active then
      e:update(dt)
    end
  end
end

ECS.Entity = Entity
ECS.World = World

return ECS
