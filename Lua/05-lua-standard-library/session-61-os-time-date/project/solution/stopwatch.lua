-- stopwatch.lua — Stopwatch
local Stopwatch = {}
Stopwatch.__index = Stopwatch

function Stopwatch.new()
  return setmetatable({
    running = false,
    startTime = 0,
    elapsed = 0,
    laps = {},
  }, Stopwatch)
end

function Stopwatch:start()
  if not self.running then
    self.running = true
    self.startTime = os.clock()
  end
end

function Stopwatch:stop()
  if self.running then
    self.elapsed = self.elapsed + (os.clock() - self.startTime)
    self.running = false
  end
end

function Stopwatch:lap()
  local current = self:getElapsed()
  table.insert(self.laps, current)
  return current
end

function Stopwatch:reset()
  self.running = false
  self.startTime = 0
  self.elapsed = 0
  self.laps = {}
end

function Stopwatch:getElapsed()
  if self.running then
    return self.elapsed + (os.clock() - self.startTime)
  end
  return self.elapsed
end

function Stopwatch:format(time)
  local mins = math.floor(time / 60)
  local secs = math.floor(time % 60)
  local ms = math.floor((time % 1) * 100)
  return string.format("%02d:%02d.%02d", mins, secs, ms)
end

return Stopwatch
