-- جلسه ۹۳ — Profiling با debug.sethook
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Profiler = require("profiler")

print("=== Lua Profiler ===\n")

-- توابع برای profiling
local function fib(n)
  if n <= 1 then return n end
  return fib(n-1) + fib(n-2)
end

local function busy(n)
  local sum = 0
  for i = 1, n do sum = sum + i end
  return sum
end

local function work()
  fib(20)
  busy(100000)
  fib(15)
  busy(50000)
end

-- profile
local profiler = Profiler.new()
profiler:start()
work()
profiler:stop()

print("=== Call counts ===")
for name, count in pairs(profiler.calls) do
  print(string.format("  %-20s %d calls", name, count))
end

print("\n=== Execution time estimate ===")
for name, time in pairs(profiler.times) do
  print(string.format("  %-20s %.4fs", name, time))
end

print("\n=== Line profiling ===")
local lineProfiler = Profiler.new()
lineProfiler:startLine()
work()
lineProfiler:stop()

local topLines = lineProfiler:getTopLines(10)
for i, line in ipairs(topLines) do
  print(string.format("  %d. line %-5d %8d hits", i, line.line, line.count))
end

print("\nSESSION93-OK")
