-- queue/task.lua — Task definition
local Task = {}
Task.__index = Task

function Task.new(opts)
  opts = opts or {}
  return setmetatable({
    id = opts.id or math.random(1000, 9999),
    name = opts.name or "task",
    priority = opts.priority or 1,
    data = opts.data or {},
    handler = opts.handler,
    status = "pending",
    retries = 0,
    createdAt = nil,
    completedAt = nil,
    lastError = nil,
    result = nil,
    nextRetryAt = nil,
  }, Task)
end

function Task:execute()
  if self.handler then
    local ok, result = pcall(self.handler, self.data)
    if ok then
      return true, result
    else
      return false, result
    end
  end
  return true, "no handler"
end

return Task
