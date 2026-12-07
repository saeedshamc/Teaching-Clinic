-- پروژهٔ جلسه ۹۱ — تست profiler
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Profiler = require("profiler")

local p = Profiler.new()

-- benchmark چند operation
p:benchmark("table creation", function()
  local t = {}
  for i = 1, 10 do t[i] = i end
end, 50000)

p:benchmark("string concat", function()
  local s = ""
  for i = 1, 10 do s = s .. "x" end
end, 50000)

p:benchmark("table.concat", function()
  local parts = {}
  for i = 1, 10 do parts[i] = "x" end
  table.concat(parts)
end, 50000)

p:benchmark("function call", function()
  local function f() return 1 end
  f()
end, 100000)

p:benchmark("math.sqrt", function()
  math.sqrt(2)
end, 100000)

p:benchmark("string.format", function()
  string.format("%d", 42)
end, 50000)

p:memorySnapshot("start")
local big = {}
for i = 1, 10000 do big[i] = {x=i, y=i*2} end
p:memorySnapshot("after 10k tables")
big = nil
collectgarbage("collect")
p:memorySnapshot("after gc")

p:report()
print("\nDONE")
