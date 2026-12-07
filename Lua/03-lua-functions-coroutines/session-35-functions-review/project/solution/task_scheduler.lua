-- پروژهٔ جلسه ۳۵ — Mini Task Scheduler
local TaskScheduler = {}
TaskScheduler.__index = TaskScheduler

function TaskScheduler.new()
  local self = setmetatable({}, TaskScheduler)
  self.tasks = {}
  self.running = false
  return self
end

function TaskScheduler:add(name, priority, fn, ...)
  table.insert(self.tasks, {
    name = name,
    priority = priority or 0,
    co = coroutine.create(fn),
    args = {...},
    done = false
  })
  table.sort(self.tasks, function(a, b) return a.priority > b.priority end)
end

function TaskScheduler:cancel(name)
  for i, t in ipairs(self.tasks) do
    if t.name == name then
      t.done = true
      table.remove(self.tasks, i)
      return true
    end
  end
  return false
end

function TaskScheduler:run()
  self.running = true
  while self.running and #self.tasks > 0 do
    local t = self.tasks[1]
    if t.done then
      table.remove(self.tasks, 1)
    else
      local ok, err = coroutine.resume(t.co, table.unpack(t.args))
      t.args = {}
      if not ok then
        print("task error:", t.name, err)
        table.remove(self.tasks, 1)
      elseif coroutine.status(t.co) == "dead" then
        print("task done:", t.name)
        table.remove(self.tasks, 1)
      end
    end
  end
end

-- تست
local sched = TaskScheduler.new()
sched:add("high", 10, function()
  for i = 1, 3 do
    print("high:", i)
    coroutine.yield()
  end
end)
sched:add("low", 1, function()
  for i = 1, 2 do
    print("low:", i)
    coroutine.yield()
  end
end)
sched:run()
print("scheduler done")
