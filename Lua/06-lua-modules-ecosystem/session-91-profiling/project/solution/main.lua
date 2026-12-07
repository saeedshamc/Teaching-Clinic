-- پروژهٔ جلسه ۹۳ — تست app profiler
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Profiler = require("app_profiler")

local p = Profiler.new("demo-app")

-- functions to profile
local function processData(n)
  local sum = 0
  for i = 1, n do sum = sum + math.sqrt(i) end
  return sum
end

local function renderUI()
  local s = ""
  for i = 1, 100 do s = s .. tostring(i) end
  return #s
end

local function gameLoop()
  for i = 1, 10 do
    processData(1000)
    renderUI()
  end
end

p:start()
gameLoop()
p:stop()
p:report()

print("\nDONE")
