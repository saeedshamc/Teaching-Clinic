-- پروژهٔ جلسه ۶۱ — تست stopwatch
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Stopwatch = require("stopwatch")
local sw = Stopwatch.new()

sw:start()
-- شبیه‌سازی کار
local sum = 0
for i = 1, 1000000 do sum = sum + i end
print("work done")

sw:lap()
sw:stop()

print("elapsed:", sw:format(sw:getElapsed()))
print("laps:", #sw.laps)
for i, lap in ipairs(sw.laps) do
  print(" lap", i, ":", sw:format(lap))
end

sw:reset()
print("after reset:", sw:format(sw:getElapsed()))
print("DONE")
