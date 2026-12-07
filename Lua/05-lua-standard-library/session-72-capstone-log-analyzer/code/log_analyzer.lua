-- log_analyzer.lua — Log Analyzer (capstone)
local Analyzer = {}
Analyzer.__index = Analyzer

function Analyzer.new()
  return setmetatable({
    total = 0,
    levels = {INFO=0, WARN=0, ERROR=0, DEBUG=0, OTHER=0},
    errorTypes = {},
    hourlyDist = {},
    messages = {},
  }, Analyzer)
end

function Analyzer:parseLine(line)
  self.total = self.total + 1
  -- format: 2024-01-15 10:30:45 [LEVEL] message
  local ts, level, msg = line:match("^(%d%d%d%d%-%d%d%-%d%d %d%d:%d%d:%d%d) %[(%w+)%] (.+)$")
  if not ts then
    self.levels.OTHER = self.levels.OTHER + 1
    return
  end
  level = level:upper()
  if self.levels[level] ~= nil then
    self.levels[level] = self.levels[level] + 1
  else
    self.levels.OTHER = self.levels.OTHER + 1
  end
  -- hourly distribution
  local hour = ts:match(" (%d%d):")
  if hour then
    self.hourlyDist[hour] = (self.hourlyDist[hour] or 0) + 1
  end
  -- error types
  if level == "ERROR" then
    local errType = msg:match("^(%w+):") or "unknown"
    self.errorTypes[errType] = (self.errorTypes[errType] or 0) + 1
  end
  -- store sample messages
  if #self.messages < 100 then
    table.insert(self.messages, {ts=ts, level=level, msg=msg})
  end
end

function Analyzer:analyzeFile(path)
  for line in io.lines(path) do
    self:parseLine(line)
  end
end

function Analyzer:analyzeText(text)
  for line in text:gmatch("[^\r\n]+") do
    self:parseLine(line)
  end
end

function Analyzer:report()
  print("=== Log Analysis Report ===")
  print("total lines:", self.total)
  print("\nLevel distribution:")
  local totalLevels = 0
  for _, v in pairs(self.levels) do totalLevels = totalLevels + v end
  for level, count in pairs(self.levels) do
    if count > 0 then
      print(string.format("  %-6s %5d (%.1f%%)", level, count, (count/self.total)*100))
    end
  end

  print("\nTop error types:")
  local sorted = {}
  for k, v in pairs(self.errorTypes) do table.insert(sorted, {type=k, count=v}) end
  table.sort(sorted, function(a, b) return a.count > b.count end)
  for i = 1, math.min(10, #sorted) do
    print(string.format("  %-15s %5d", sorted[i].type, sorted[i].count))
  end

  print("\nHourly distribution:")
  local hours = {}
  for h in pairs(self.hourlyDist) do table.insert(hours, h) end
  table.sort(hours)
  for _, h in ipairs(hours) do
    local bar = string.rep("█", math.floor(self.hourlyDist[h] / 5))
    print(string.format("  %s: %3d %s", h, self.hourlyDist[h], bar))
  end
end

return Analyzer
