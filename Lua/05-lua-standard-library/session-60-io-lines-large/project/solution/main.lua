-- پروژهٔ جلسه ۶۰ — تست log analyzer
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Analyzer = require("log_analyzer")

-- ساخت فایل log تست
local f = io.open("test.log", "w")
for i = 1, 1000 do
  local level = ({"INFO", "WARN", "ERROR"})[math.random(1, 3)]
  local err = ({"TIMEOUT", "CONN_REFUSED", "NULL_PTR", "IO_ERROR"})[math.random(1, 4)]
  f:write(string.format("2024-01-01 %02d:%02d:%02d [%s] %s: something happened\n",
    math.random(0,23), math.random(0,59), math.random(0,59), level, err))
end
f:close()

local analyzer = Analyzer.new()
analyzer:analyzeFile("test.log")
analyzer:report()
os.remove("test.log")
print("DONE")
