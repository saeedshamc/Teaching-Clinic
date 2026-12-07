-- mymod.lua — نمونه module
local M = {}
M.version = "1.0"
function M.hello(name) return "hello " .. (name or "world") end
function M.add(a, b) return a + b end
return M
