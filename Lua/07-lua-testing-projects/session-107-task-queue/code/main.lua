-- جلسه ۱۰۹ — Task Queue Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

print("=== Task Queue Demo ===")

local Queue = require("queue")
local Task = require("queue.task")
local Worker = require("queue.worker")

-- ساخت queue
local queue = Queue.new({
  maxRetries = 3,
  retryDelay = 1,
  persist = false,
})

-- ساخت workers
local workers = {}
for i = 1, 3 do
  local w = Worker.new({
    id = "worker-" .. i,
    queue = queue,
  })
  w.onTask = function(task)
    print(string.format("  [%s] Processing task %d (priority=%d)", w.id, task.id, task.priority))
    -- شبیه‌سازی کار
    local ok = math.random() > 0.2  -- 80% success
    if ok then
      return true, "done"
    else
      return false, "temporary error"
    end
  end
  w:start()
  table.insert(workers, w)
end

-- ساخت tasks
print("\n--- Adding Tasks ---")
for i = 1, 10 do
  local task = Task.new({
    id = i,
    name = "task-" .. i,
    priority = math.random(1, 5),
    data = {value = i * 10},
    handler = function(data)
      return "processed " .. data.value
    end,
  })
  queue:push(task)
end

print("Queue size: " .. queue:size())
print("Pending: " .. queue:pendingCount())

-- اجرای workers
print("\n--- Processing ---")
for round = 1, 20 do
  for _, w in ipairs(workers) do
    w:process()
  end
  
  if queue:pendingCount() == 0 then
    print("All tasks processed!")
    break
  end
end

-- نمایش stats
print("\n--- Stats ---")
print("Completed: " .. queue:completedCount())
print("Failed: " .. queue:failedCount())
print("Retries: " .. queue:retryCount())
print("Dead letter: " .. queue:deadLetterCount())

-- نمایش dead letter queue
if queue:deadLetterCount() > 0 then
  print("\n--- Dead Letter Queue ---")
  for _, task in ipairs(queue.deadLetter) do
    print(string.format("  Task %d: %d retries, last error: %s", 
      task.id, task.retries, task.lastError or "unknown"))
  end
end

print("\nSESSION109-OK")
