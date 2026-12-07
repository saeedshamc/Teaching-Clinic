-- جلسه ۶۱ — os time/date

print("=== os.time ===")
print("current timestamp:", os.time())

print("\n=== os.date ===")
print("default:", os.date())
print("iso:", os.date("%Y-%m-%d %H:%M:%S"))
print("date only:", os.date("%Y-%m-%d"))
print("time only:", os.date("%H:%M:%S"))
print("weekday:", os.date("%A"))
print("month name:", os.date("%B"))

print("\n=== os.date('*t') ===")
local now = os.date("*t")
for k, v in pairs(now) do print(" ", k, v) end

print("\n=== os.time از table ===")
local custom = os.time({year=2024, month=6, day=15, hour=12, min=30, sec=0})
print("custom timestamp:", custom)
print("formatted:", os.date("%Y-%m-%d %H:%M:%S", custom))

print("\n=== os.difftime ===")
local t1 = os.time()
local busy=0; for i=1,50000000 do busy=busy+i end  -- delay
local t2 = os.time()
print("diff:", os.difftime(t2, t1), "seconds")

print("\n=== os.clock برای benchmark ===")
local function slowFunc()
  local sum = 0
  for i = 1, 1000000 do sum = sum + i end
  return sum
end
local start = os.clock()
local result = slowFunc()
local elapsed = os.clock() - start
print("result:", result)
print("elapsed:", string.format("%.4f", elapsed), "seconds")

print("\n=== date arithmetic ===")
local tomorrow = os.time({year=2024, month=1, day=1}) + 86400
print("tomorrow:", os.date("%Y-%m-%d", tomorrow))
local nextWeek = os.time() + (7 * 86400)
print("next week:", os.date("%Y-%m-%d", nextWeek))

print("\n=== timezone ===")
print("timezone:", os.date("%z"))
print("utc offset:", os.date("%z"))

print("\n=== os.getenv ===")
print("PATH exists:", os.getenv("PATH") ~= nil)
print("USER:", os.getenv("USER") or os.getenv("USERNAME"))

print("\nSESSION61-OK")
