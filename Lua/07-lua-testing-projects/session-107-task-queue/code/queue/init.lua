-- queue/init.lua — Task Queue
local Queue = {}
Queue.__index = Queue

local Task = require("queue.task")

function Queue.new(opts)
  opts = opts or {}
  return setmetatable({
    maxRetries = opts.maxRetries or 3,
    retryDelay = opts.retryDelay or 1,
    persist = opts.persist or false,
    storage = opts.storage,
    pending = {},
    processing = {},
    completed = {},
    failed = {},
    deadLetter = {},
    stats = {
      pushed = 0,
      completed = 0,
      failed = 0,
      retries = 0,
    },
  }, Queue)
end

function Queue:push(task)
  if type(task) ~= "table" then
    task = Task.new(task)
  end
  
  task.status = "pending"
  task.retries = 0
  task.createdAt = os.time()
  
  -- insert by priority (higher priority first)
  local inserted = false
  for i, t in ipairs(self.pending) do
    if task.priority > t.priority then
      table.insert(self.pending, i, task)
      inserted = true
      break
    end
  end
  if not inserted then
    table.insert(self.pending, task)
  end
  
  self.stats.pushed = self.stats.pushed + 1
  return task
end

function Queue:pop()
  if #self.pending == 0 then return nil end
  local task = table.remove(self.pending, 1)
  task.status = "processing"
  table.insert(self.processing, task)
  return task
end

function Queue:complete(task, result)
  for i, t in ipairs(self.processing) do
    if t == task then
      table.remove(self.processing, i)
      break
    end
  end
  
  task.status = "completed"
  task.result = result
  task.completedAt = os.time()
  table.insert(self.completed, task)
  self.stats.completed = self.stats.completed + 1
end

function Queue:fail(task, error)
  for i, t in ipairs(self.processing) do
    if t == task then
      table.remove(self.processing, i)
      break
    end
  end
  
  task.retries = task.retries + 1
  task.lastError = error
  self.stats.retries = self.stats.retries + 1
  
  if task.retries >= self.maxRetries then
    -- move to dead letter
    task.status = "dead"
    table.insert(self.deadLetter, task)
    table.insert(self.failed, task)
    self.stats.failed = self.stats.failed + 1
  else
    -- requeue with delay
    task.status = "pending"
    task.nextRetryAt = os.time() + (self.retryDelay * task.retries)
    table.insert(self.pending, task)
  end
end

function Queue:size()
  return #self.pending
end

function Queue:pendingCount()
  return #self.pending
end

function Queue:completedCount()
  return #self.completed
end

function Queue:failedCount()
  return #self.failed
end

function Queue:retryCount()
  return self.stats.retries
end

function Queue:deadLetterCount()
  return #self.deadLetter
end

function Queue:getStats()
  return self.stats
end

return Queue
