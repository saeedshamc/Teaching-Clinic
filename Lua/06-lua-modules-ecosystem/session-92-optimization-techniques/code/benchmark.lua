-- benchmark.lua — Benchmark Framework
local Bench = {}
Bench.__index = Bench

function Bench.new()
  return setmetatable({results = {}}, Bench)
end

function Bench:run(name, iterations, fn)
  -- warmup
  for i = 1, math.min(10, iterations) do fn() end
  
  collectgarbage("collect")
  local start = os.clock()
  
  for i = 1, iterations do
    fn()
  end
  
  local elapsed = os.clock() - start
  local opsPerSec = iterations / elapsed
  
  table.insert(self.results, {
    name = name,
    iterations = iterations,
    elapsed = elapsed,
    opsPerSec = opsPerSec,
  })
  
  print(string.format("  %-25s %10.0f ops/sec (%d iterations in %.3fs)",
    name, opsPerSec, iterations, elapsed))
end

function Bench:report()
  print("\n=== Benchmark Report ===")
  table.sort(self.results, function(a, b) return a.opsPerSec > b.opsPerSec end)
  for i, r in ipairs(self.results) do
    print(string.format("  %2d. %-25s %12.0f ops/sec", i, r.name, r.opsPerSec))
  end
end

return Bench
