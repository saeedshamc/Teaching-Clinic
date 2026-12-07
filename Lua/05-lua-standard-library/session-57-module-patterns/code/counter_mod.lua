-- counter_mod.lua — function module با singleton state
local count = 0
return function()
  count = count + 1
  return count
end
