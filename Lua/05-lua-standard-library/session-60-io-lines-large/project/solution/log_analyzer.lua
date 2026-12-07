-- log_analyzer.lua — Log Analyzer
local Analyzer = {}
Analyzer.__index = Analyzer

function Analyzer.new()
  return setmetatable({
    total = 0,
    errors = 0,
    warnings = 0,
    infos = 0,
    errorTypes = {},
    hourlyCount = {},
  }, Analyzer)
end

function Analyzer:analyzeLine(line)
  self.total = self.total + 1
  if line:match("ERROR") then
    self.errors = self.errors + 1
    local errType = line:match("ERROR%s+(%w+)") or "unknown"
    self.errorTypes[errType] = (self.errorTypes[errType] or 0) + 1
  elseif line:match("WARN") then
    self.warnings = self.warnings + 1
  elseif line:match("INFO") then
    self.infos = self.infos + 1
  end
  local hour = line:match("%(d%d):")
  if hour then
    self.hourlyCount[hour] = (self.hourlyCount[hour] or 0) + 1
  end
end

function Analyzer:analyzeFile(path)
  for line in io.lines(path) do
    self:analyzeLine(line)
  end
end

function Analyzer:report()
  print("=== Log Analysis Report ===")
  print("total lines:", self.total)
  print("errors:", self.errors)
  print("warnings:", self.warnings)
  print("infos:", self.infos)
  print("\nTop error types:")
  local sorted = {}
  for k, v in pairs(self.errorTypes) do table.insert(sorted, {type=k, count=v}) end
  table.sort(sorted, function(a, b) return a.count > b.count end)
  for i = 1, math.min(5, #sorted) do
    print(" ", sorted[i].type, sorted[i].count)
  end
end

return Analyzer
