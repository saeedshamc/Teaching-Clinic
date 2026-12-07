-- پروژهٔ جلسه ۶۷ — تست profiler
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Profiler = require("profiler")
local profiler = Profiler.new()

local function work1()
  local sum = 0
  for i = 1, 100000 do sum = sum + i end
  return sum
end

local function work2()
  local sum = 0
  for i = 1, 50000 do sum = sum + i * 2 end
  return sum
end

profiler:start()
for i = 1, 10 do
  work1()
  work2()
end
profiler:stop()
profiler:report()
print("DONE")
