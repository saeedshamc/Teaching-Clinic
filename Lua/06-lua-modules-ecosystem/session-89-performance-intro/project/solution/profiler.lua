-- profiler.lua — Performance Profiler
local Profiler = {}
Profiler.__index = Profiler

function Profiler.new()
  return setmetatable({
    samples = {},
    memoryLog = {},
  }, Profiler)
end

function Profiler:benchmark(name, fn, iterations)
  iterations = iterations or 10000
  collectgarbage("collect")
  
  local memBefore = collectgarbage("count")
  local start = os.clock()
  
  for i = 1, iterations do fn() end
  
  local elapsed = os.clock() - start
  local memAfter = collectgarbage("count")
  
  local result = {
    name = name,
    iterations = iterations,
    time = elapsed,
    opsPerSec = iterations / elapsed,
    memUsed = memAfter - memBefore,
    memPerOp = (memAfter - memBefore) / iterations,
  }
  
  table.insert(self.samples, result)
  return result
end

function Profiler:memorySnapshot(label)
  local mem = collectgarbage("count")
  table.insert(self.memoryLog, {label=label, mem=mem, time=os.clock()})
  return mem
end

function Profiler:detectHotspots()
  -- ساده: sorted by time
  local sorted = {}
  for _, s in ipairs(self.samples) do table.insert(sorted, s) end
  table.sort(sorted, function(a, b) return a.time > b.time end)
  return sorted
end

function Profiler:report()
  print("=== Performance Report ===")
  print("\nTop hotspots (by total time):")
  local sorted = self:detectHotspots()
  for i = 1, math.min(10, #sorted) do
    local s = sorted[i]
    print(string.format("  %2d. %-25s %8.3fs (%d ops)", i, s.name, s.time, s.iterations))
  end
  
  print("\nMemory usage:")
  for _, m in ipairs(self.memoryLog) do
    print(string.format("  %-20s %.1f KB", m.label, m.mem))
  end
end

return Profiler
