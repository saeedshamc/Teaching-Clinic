-- جلسه ۷۲ — Capstone: Log Analyzer
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Analyzer = require("log_analyzer")

print("=== ساخت فایل log ===")
local f = io.open("app.log", "w")
math.randomseed(42)
local levels = {"INFO", "WARN", "ERROR", "DEBUG"}
local errors = {"TIMEOUT", "CONN_REFUSED", "NULL_PTR", "IO_ERROR", "AUTH_FAIL", "DB_ERROR"}
for i = 1, 500 do
  local level = levels[math.random(1, #levels)]
  local ts = string.format("2024-01-15 %02d:%02d:%02d", math.random(0,23), math.random(0,59), math.random(0,59))
  local msg
  if level == "ERROR" then
    msg = errors[math.random(1, #errors)] .. ": something failed"
  else
    msg = "normal operation " .. i
  end
  f:write(string.format("%s [%s] %s\n", ts, level, msg))
end
f:close()
print("created 500 log lines")

print("\n=== analyze ===")
local analyzer = Analyzer.new()
analyzer:analyzeFile("app.log")

print("\n=== report ===")
analyzer:report()

os.remove("app.log")
print("\nSESSION72-OK")
