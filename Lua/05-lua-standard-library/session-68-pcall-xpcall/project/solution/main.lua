-- پروژهٔ جلسه ۶۸ — تست safe executor
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Executor = require("safe_executor")
local exec = Executor.new()

-- single execute
exec:execute("add", function(a, b) return a + b end, 5, 3)
exec:execute("divide", function(a, b)
  if b == 0 then error("div by zero") end
  return a / b
end, 10, 0)

-- with retry
exec:executeWithRetry("flaky", function()
  math.randomseed(os.time())
  if math.random() < 0.5 then error("random fail") end
  return "success"
end, 5)

-- batch
local tasks = {
  {name="task1", fn=function() return "ok1" end},
  {name="task2", fn=function() error("fail2") end},
  {name="task3", fn=function() return "ok3" end},
  {name="task4", fn=function() error("fail4") end},
}
exec:executeBatch(tasks)

exec:report()
print("DONE")
