-- پروژهٔ جلسه ۷۲ — تست log monitor
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Monitor = require("log_monitor")
local Analyzer = require("log_analyzer")

-- ساخت فایل‌های log
local f1 = io.open("app1.log", "w")
local f2 = io.open("app2.log", "w")
for i = 1, 100 do
  f1:write(string.format("2024-01-15 10:%02d:%02d [%s] message %d\n",
    math.random(0,59), math.random(0,59),
    ({"INFO","WARN","ERROR"})[math.random(1,3)], i))
  f2:write(string.format("2024-01-15 11:%02d:%02d [%s] message %d\n",
    math.random(0,59), math.random(0,59),
    ({"INFO","WARN","ERROR"})[math.random(1,3)], i))
end
f1:close(); f2:close()

local monitor = Monitor.new()
monitor:addFile("app1.log")
monitor:addFile("app2.log")

-- alert rule: error rate > 20%
monitor:addRule("high_error_rate",
  function(stats, line) return stats.errors > 20 end,
  function(stats, line)
    monitor:addAlert("high error rate in file")
  end
)

monitor:tail("app1.log", 50)
monitor:tail("app2.log", 50)
monitor:report()

-- analyzer برای مقایسه
local analyzer = Analyzer.new()
analyzer:analyzeFile("app1.log")
print("\n=== Detailed Analysis (app1.log) ===")
analyzer:report()

os.remove("app1.log"); os.remove("app2.log")
print("DONE")
