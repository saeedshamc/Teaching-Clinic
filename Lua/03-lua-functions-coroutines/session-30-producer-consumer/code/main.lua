-- جلسه ۳۰ — Producer/Consumer با Coroutine

print("=== Basic producer/consumer ===")
local function producer()
  for i = 1, 5 do
    print("producing:", i)
    coroutine.yield(i)
  end
end

local co = coroutine.create(producer)
while true do
  local ok, item = coroutine.resume(co)
  if not ok or not item then break end
  print("consuming:", item * 2)
end

print("\n=== Channel pattern ===")
local function makeChannel()
  local queue = {}
  local waiting = nil
  
  return {
    send = function(value)
      if waiting then
        local co = waiting
        waiting = nil
        coroutine.resume(co, value)
      else
        table.insert(queue, value)
      end
    end,
    receive = function()
      if #queue > 0 then
        return table.remove(queue, 1)
      else
        local co = coroutine.running()
        waiting = co
        return coroutine.yield()
      end
    end
  }
end

local ch = makeChannel()
local consumer = coroutine.create(function()
  for i = 1, 3 do
    local v = ch.receive()
    print("received:", v)
  end
end)

coroutine.resume(consumer)  -- starts, waits
ch.send("a")
ch.send("b")
ch.send("c")

print("\n=== Scheduler ===")
local tasks = {}
local function addTask(name, f)
  table.insert(tasks, {name = name, co = coroutine.create(f)})
end

addTask("task1", function()
  for i = 1, 3 do
    print("task1:", i)
    coroutine.yield()
  end
end)

addTask("task2", function()
  for i = 1, 3 do
    print("task2:", i)
    coroutine.yield()
  end
end)

while #tasks > 0 do
  local task = table.remove(tasks, 1)
  if coroutine.status(task.co) ~= "dead" then
    coroutine.resume(task.co)
    if coroutine.status(task.co) ~= "dead" then
      table.insert(tasks, task)
    else
      print("finished:", task.name)
    end
  end
end
