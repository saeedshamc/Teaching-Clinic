-- log_monitor.lua — Log Monitoring System
local Monitor = {}
Monitor.__index = Monitor

function Monitor.new()
  return setmetatable({
    files = {},
    alerts = {},
    stats = {},
    rules = {},
  }, Monitor)
end

function Monitor:addFile(path)
  table.insert(self.files, path)
end

function Monitor:addRule(name, condition, action)
  table.insert(self.rules, {name=name, condition=condition, action=action})
end

function Monitor:processLine(path, line)
  local fileStats = self.stats[path] or {total=0, errors=0, warnings=0}
  self.stats[path] = fileStats
  fileStats.total = fileStats.total + 1

  local level = line:match("%[(%w+)%]")
  if level == "ERROR" then fileStats.errors = fileStats.errors + 1
  elseif level == "WARN" then fileStats.warnings = fileStats.warnings + 1 end

  -- check rules
  for _, rule in ipairs(self.rules) do
    if rule.condition(fileStats, line) then
      rule.action(fileStats, line)
    end
  end
end

function Monitor:tail(path, lines)
  lines = lines or 10
  local f = io.open(path, "r")
  if not f then return end
  local all = {}
  for line in f:lines() do table.insert(all, line) end
  f:close()
  local start = math.max(1, #all - lines + 1)
  for i = start, #all do
    self:processLine(path, all[i])
  end
end

function Monitor:report()
  print("=== Log Monitor Report ===")
  for path, stats in pairs(self.stats) do
    print("\n" .. path)
    print("  total:", stats.total, "errors:", stats.errors, "warnings:", stats.warnings)
    if stats.total > 0 then
      print(string.format("  error rate: %.1f%%", (stats.errors/stats.total)*100))
    end
  end
  if #self.alerts > 0 then
    print("\nAlerts:")
    for _, a in ipairs(self.alerts) do print("  " .. a) end
  end
end

function Monitor:addAlert(msg)
  table.insert(self.alerts, msg)
end

return Monitor
