-- profiler.lua — Counting Profiler with debug.sethook
local Profiler = {}
Profiler.__index = Profiler

function Profiler.new()
  return setmetatable({
    calls = {},
    times = {},
    lineCounts = {},
    startTime = 0,
    callStack = {},
  }, Profiler)
end

function Profiler:start()
  self.calls = {}
  self.times = {}
  self.callStack = {}
  self.startTime = os.clock()
  
  debug.sethook(function(event)
    if event == "call" then
      local info = debug.getinfo(2, "nS")
      local name = info.name or info.short_src or "?"
      self.calls[name] = (self.calls[name] or 0) + 1
      table.insert(self.callStack, {name=name, time=os.clock()})
    elseif event == "return" then
      local frame = table.remove(self.callStack)
      if frame then
        local elapsed = os.clock() - frame.time
        self.times[frame.name] = (self.times[frame.name] or 0) + elapsed
      end
    end
  end, "cr")  -- call + return
end

function Profiler:stop()
  debug.sethook()
  self.totalTime = os.clock() - self.startTime
end

function Profiler:startLine()
  self.lineCounts = {}
  debug.sethook(function(event, line)
    if event == "line" then
      local info = debug.getinfo(2, "S")
      local key = (info.short_src or "?") .. ":" .. line
      self.lineCounts[key] = (self.lineCounts[key] or 0) + 1
    end
  end, "l")
end

function Profiler:stopLine()
  debug.sethook()
end

function Profiler:getTopLines(n)
  n = n or 10
  local lines = {}
  for key, count in pairs(self.lineCounts) do
    local src, line = key:match("^(.-):(%d+)$")
    table.insert(lines, {src=src, line=tonumber(line), count=count})
  end
  table.sort(lines, function(a, b) return a.count > b.count end)
  local result = {}
  for i = 1, math.min(n, #lines) do
    table.insert(result, lines[i])
  end
  return result
end

function Profiler:report()
  print("=== Profile Report ===")
  print("total time:", string.format("%.4fs", self.totalTime or 0))
  
  print("\nTop functions by time:")
  local sorted = {}
  for name, time in pairs(self.times) do
    table.insert(sorted, {name=name, time=time, calls=self.calls[name] or 0})
  end
  table.sort(sorted, function(a, b) return a.time > b.time end)
  for i = 1, math.min(10, #sorted) do
    local f = sorted[i]
    print(string.format("  %-20s %8.4fs (%d calls, %.6fs/call)",
      f.name, f.time, f.calls, f.calls > 0 and f.time/f.calls or 0))
  end
end

return Profiler
