-- obj_mod.lua — module که class برمی‌گرداند
local Obj = {}
Obj.__index = Obj
function Obj.new(name)
  return setmetatable({name=name}, Obj)
end
function Obj:describe() return "object: " .. self.name end
return Obj
