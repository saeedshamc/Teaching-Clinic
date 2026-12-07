-- پروژهٔ جلسه ۱۰۹ — Complete Task Queue Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

local Queue = require("queue")
local Task = require("queue.task")
local Worker = require("queue.worker")

print("=== Complete Task Queue ===")

local queue = Queue.new({maxRetries=2, retryDelay=1})

-- workers با rate limiting
local workers = {}
for i = 1, 2 do
  local w = Worker.new({id="w"..i, queue=queue})
  w.onTask = function(task)
    print(string.format("  [%s] %s -> %s", w.id, task.name, task.data.action or "process"))
    if task.handler then
      return task:execute()
    end
    return true, "ok"
  end
  w:start()
  table.insert(workers, w)
end

-- scheduled task
local scheduled = Task.new({
  name="daily-report",
  priority=5,
  scheduledAt = os.time() + 3600,
  handler=function() return "report generated" end,
})
queue:push(scheduled)

-- normal tasks
for i = 1, 5 do
  queue:push(Task.new({
    name="task-"..i,
    priority=i,
    data={action="process", item=i},
  }))
end

-- یک task که fail می‌شود
queue:push(Task.new({
  name="failing-task",
  priority=3,
  handler=function() error("intentional failure") end,
}))

print("\n--- Processing ---")
for round = 1, 30 do
  local processed = false
  for _, w in ipairs(workers) do
    if w:process() then processed = true end
  end
  if queue:pendingCount() == 0 and not processed then break end
end

print("\n--- Final Stats ---")
local stats = queue:getStats()
for k, v in pairs(stats) do
  print("  " .. k .. ": " .. v)
end
print("Dead letter: " .. queue:deadLetterCount())

print("\nDONE")
