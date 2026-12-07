-- queue/worker.lua — Worker
local Worker = {}
Worker.__index = Worker

function Worker.new(opts)
  opts = opts or {}
  return setmetatable({
    id = opts.id or ("worker-" .. math.random(100, 999)),
    queue = opts.queue,
    onTask = opts.onTask,
    running = false,
    currentTask = nil,
    stats = {
      processed = 0,
      succeeded = 0,
      failed = 0,
    },
  }, Worker)
end

function Worker:start()
  self.running = true
end

function Worker:stop()
  self.running = false
end

function Worker:process()
  if not self.running then return false end
  if self.currentTask then return false end  -- busy
  
  local task = self.queue:pop()
  if not task then return false end
  
  self.currentTask = task
  task.workerId = self.id
  
  local ok, result
  if self.onTask then
    ok, result = pcall(self.onTask, task)
  else
    ok, result = task:execute()
  end
  
  if ok and result ~= false then
    self.queue:complete(task, result)
    self.stats.succeeded = self.stats.succeeded + 1
  else
    self.queue:fail(task, result or "unknown error")
    self.stats.failed = self.stats.failed + 1
  end
  
  self.stats.processed = self.stats.processed + 1
  self.currentTask = nil
  return true
end

function Worker:getStats()
  return self.stats
end

return Worker
