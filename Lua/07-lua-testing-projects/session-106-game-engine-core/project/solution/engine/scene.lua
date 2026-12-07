-- engine/scene.lua — Scene management
local Scene = {}
Scene.__index = Scene

function Scene.new(name, engine)
  return setmetatable({
    name = name,
    engine = engine,
    entities = {},
    onEnter = nil,
    onExit = nil,
    onUpdate = nil,
  }, Scene)
end

function Scene:createEntity(name)
  local entity = self.engine.ecs.Entity.new(#self.entities + 1, name)
  table.insert(self.entities, entity)
  return entity
end

function Scene:getEntity(name)
  for _, e in ipairs(self.entities) do
    if e.name == name then return e end
  end
  return nil
end

function Scene:destroyEntity(entity)
  for i, e in ipairs(self.entities) do
    if e == entity then
      table.remove(self.entities, i)
      break
    end
  end
end

function Scene:enter()
  if self.onEnter then self.onEnter(self) end
end

function Scene:exit()
  if self.onExit then self.onExit(self) end
end

function Scene:update(dt)
  if self.onUpdate then self.onUpdate(self, dt) end
end

return Scene
