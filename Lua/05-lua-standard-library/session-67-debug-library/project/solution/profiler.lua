-- profiler.lua — Debug Profiler
local Profiler = {}
Profiler.__index = Profiler

function Profiler.new()
  return setmetatable({
    callCounts = {},
    totalTime = {},
    _active = {},
  }, Profiler)
end

function Profiler:start()
  debug.sethook(function(event, line)
    if event == "call" then
      local info = debug.getinfo(2, "nS")
      local name = info.name or info.short_src .. ":" .. (info.linedefined or "?")
      self.callCounts[name] = (self.callCounts[name] or 0) + 1
      self._active[name] = os.clock()
    elseif event == "return" then
      local info = debug.getinfo(2, "nS")
      local name = info.name or info.short_src .. ":" .. (info.linedefined or "?")
      local start = self._active[name]
      if start then
        self.totalTime[name] = (self.totalTime[name] or 0) + (os.clock() - start)
        self._active[name] = nil
      end
    end
  end, "cr")
end

function Profiler:stop()
  debug.sethook()
end

function Profiler:report()
  print("=== Profile Report ===")
  local sorted = {}
  for name, time in pairs(self.totalTime) do
    table.insert(sorted, {name=name, calls=self.callCounts[name] or 0, time=time})
  end
  table.sort(sorted, function(a, b) return a.time > b.time end)
  for i = 1, math.min(10, #sorted) do
    local s = sorted[i]
    print(string.format("%-30s calls:%5d time:%.4fs", s.name, s.calls, s.time))
  end
end

return Profiler
