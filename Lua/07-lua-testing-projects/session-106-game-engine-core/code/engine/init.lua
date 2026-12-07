-- engine/init.lua — Game engine core
local Engine = {}
Engine.__index = Engine

local ECS = require("engine.ecs")
local Scene = require("engine.scene")

function Engine.new(opts)
  opts = opts or {}
  return setmetatable({
    width = opts.width or 800,
    height = opts.height or 600,
    title = opts.title or "Game",
    ecs = ECS.new(),
    scenes = {},
    currentScene = nil,
    systems = {},
    components = {},
    running = false,
    time = 0,
  }, Engine)
end

-- === Component Registration ===
function Engine:component(name, defaults)
  self.components[name] = defaults or {}
end

-- === System Registration ===
function Engine:system(name, requiredComponents, callback)
  table.insert(self.systems, {
    name = name,
    components = requiredComponents,
    callback = callback,
  })
end

-- === Scene Management ===
function Engine:scene(name)
  return Scene.new(name, self)
end

function Engine:addScene(scene)
  self.scenes[scene.name] = scene
end

function Engine:setScene(name)
  if self.scenes[name] then
    self.currentScene = self.scenes[name]
    self.currentScene:enter()
  end
end

-- === Game Loop ===
function Engine:update(dt)
  self.time = self.time + dt
  
  if self.currentScene then
    -- update scene entities
    for _, entity in ipairs(self.currentScene.entities) do
      entity:update(dt)
    end
    
    -- run systems
    for _, system in ipairs(self.systems) do
      for _, entity in ipairs(self.currentScene.entities) do
        -- check if entity has all required components
        local hasAll = true
        local components = {}
        for _, compName in ipairs(system.components) do
          local comp = entity:getComponent(compName)
          if not comp then
            hasAll = false
            break
          end
          table.insert(components, comp)
        end
        
        if hasAll then
          local args = {entity}
          for _, c in ipairs(components) do table.insert(args, c) end
          table.insert(args, dt)
          system.callback(table.unpack(args))
        end
      end
    end
  end
end

function Engine:draw()
  -- در LÖVE version اینجا render می‌شود
end

function Engine:run()
  self.running = true
  while self.running do
    self:update(1/60)
    self:draw()
  end
end

function Engine:quit()
  self.running = false
end

return Engine
