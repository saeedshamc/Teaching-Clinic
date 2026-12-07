-- class.lua — Lightweight class system with inheritance
local Class = {}
Class.__index = Class

local function newClass(super)
  local cls = {}
  cls.__index = cls
  cls._super = super
  cls._name = "Class"
  
  -- inheritance: copy methods from parent
  if super then
    setmetatable(cls, {__index = super})
  end
  
  function cls.new(...)
    local instance = setmetatable({}, cls)
    if instance.init then
      instance:init(...)
    end
    return instance
  end
  
  function cls:extend(name)
    local child = newClass(self)
    child._name = name or "Unnamed"
    return child
  end
  
  function cls:isA(class)
    local c = getmetatable(self).__index
    while c do
      if c == class then return true end
      c = c._super
    end
    return false
  end
  
  return cls
end

function Class.new(super)
  return newClass(super)
end

function Class.isA(instance, class)
  local mt = getmetatable(instance)
  while mt do
    if mt == class then return true end
    mt = mt._super
  end
  return false
end

return Class
