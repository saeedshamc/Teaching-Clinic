-- module.lua — ماژول برای تست
local M = {}

function M.add(a, b) return a + b end
function M.subtract(a, b) return a - b end
function M.multiply(a, b) return a * b end
function M.divide(a, b)
  if b == 0 then error("division by zero") end
  return a / b
end
function M.isEven(n) return n % 2 == 0 end
function M.clamp(n, min, max)
  if n < min then return min end
  if n > max then return max end
  return n
end
function M.reverse(s) return s:reverse() end
function M.words(s)
  local t = {}
  for w in s:gmatch("%S+") do table.insert(t, w) end
  return t
end
function M.sum(t)
  local s = 0
  for _, v in ipairs(t) do s = s + v end
  return s
end

return M
