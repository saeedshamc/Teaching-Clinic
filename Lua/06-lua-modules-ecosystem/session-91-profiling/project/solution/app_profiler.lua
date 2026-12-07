-- app_profiler.lua — Application Profiler
local Profiler = {}
Profiler.__index = Profiler

function Profiler.new(name)
  return setmetatable({
    name = name or "app",
    functions = {},
    callGraph = {},
    totalTime = 0,
    running = false,
  }, Profiler)
end

function Profiler:profile(fn, ...)
  if not self.running then return fn(...) end
  
  local name = debug.getinfo(2, "n").name or "anonymous"
  local start = os.clock()
  
  local results = {pcall(fn, ...)}
  local elapsed = os.clock() - start
  
  -- record
  local f = self.functions[name] or {calls=0, totalTime=0, maxTime=0}
  f.calls = f.calls + 1
  f.totalTime = f.totalTime + elapsed
  if elapsed > f.maxTime then f.maxTime = elapsed end
  self.functions[name] = f
  
  return table.unpack(results)
end

function Profiler:start()
  self.running = true
  self.startTime = os.clock()
  
  debug.sethook(function(event)
    if event == "call" then
      local info = debug.getinfo(2, "nS")
      local name = info.name or info.short_src or "?"
      -- track call graph
      self.callGraph[name] = (self.callGraph[name] or 0) + 1
    end
  end, "c")
end

function Profiler:stop()
  self.running = false
  debug.sethook()
  self.totalTime = os.clock() - self.startTime
end

function Profiler:report()
  print("=== " .. self.name .. " Profile ===")
  print("total time:", string.format("%.4fs", self.totalTime))
  
  print("\nFunctions by total time:")
  local sorted = {}
  for name, f in pairs(self.functions) do
    table.insert(sorted, {name=name, calls=f.calls, time=f.totalTime, max=f.maxTime})
  end
  table.sort(sorted, function(a, b) return a.time > b.time end)
  
  for i = 1, math.min(15, #sorted) do
    local f = sorted[i]
    local avg = f.calls > 0 and f.time / f.calls or 0
    print(string.format("  %-25s %8.4fs | %6d calls | avg %.6fs | max %.4fs",
      f.name, f.time, f.calls, avg, f.max))
  end
  
  print("\nCall frequency:")
  local freq = {}
  for name, count in pairs(self.callGraph) do
    table.insert(freq, {name=name, count=count})
  end
  table.sort(freq, function(a, b) return a.count > b.count end)
  for i = 1, math.min(10, #freq) do
    print(string.format("  %-25s %8d calls", freq[i].name, freq[i].count))
  end
end

return Profiler
