-- counter.lua — module که function برمی‌گرداند
local count = 0
return function()
  count = count + 1
  return count
end
