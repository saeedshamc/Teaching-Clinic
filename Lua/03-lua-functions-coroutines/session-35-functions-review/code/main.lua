-- جلسه ۳۵ — مرور توابع و Coroutineها

print("=== Functions Review ===")

-- multiple returns
local function multi()
  return 1, "two", true
end
print("multi returns:", multi())

-- varargs
local function sum(...)
  local total = 0
  for _, v in ipairs({...}) do total = total + v end
  return total
end
print("sum:", sum(1, 2, 3, 4, 5))

-- closure
local function counter()
  local count = 0
  return function()
    count = count + 1
    return count
  end
end
local c = counter()
print("counter:", c(), c(), c())

-- higher-order
local function map(t, f)
  local r = {}
  for i, v in ipairs(t) do r[i] = f(v) end
  return r
end
print("map:", table.concat(map({1,2,3}, function(x) return x*2 end), ", "))

print("\n=== Coroutine Review ===")

-- basic coroutine
local co = coroutine.create(function(a, b)
  print("start:", a + b)
  local x = coroutine.yield("first")
  print("got:", x)
  local y, z = coroutine.yield("second")
  print("got2:", y, z)
  return "done"
end)

print("status:", coroutine.status(co))
print("resume1:", coroutine.resume(co, 5, 3))
print("status:", coroutine.status(co))
print("resume2:", coroutine.resume(co, "hello"))
print("resume3:", coroutine.resume(co, 10, 20))
print("status:", coroutine.status(co))

-- wrap
local gen = coroutine.wrap(function()
  for i = 1, 3 do coroutine.yield(i * 10) end
end)
print("wrap:", gen(), gen(), gen())

-- iterator
local function countdown(n)
  return coroutine.wrap(function()
    while n > 0 do
      coroutine.yield(n)
      n = n - 1
    end
  end)
end
for v in countdown(3) do print("countdown:", v) end

print("\n=== Combined: Task Scheduler ===")
local function scheduler()
  local tasks = {}
  return {
    add = function(self, fn, ...)
      table.insert(tasks, {co = coroutine.create(fn), args = {...}})
    end,
    run = function(self)
      local pending = true
      while pending do
        pending = false
        for i = #tasks, 1, -1 do
          local t = tasks[i]
          if coroutine.status(t.co) ~= "dead" then
            pending = true
            coroutine.resume(t.co, table.unpack(t.args))
            t.args = {}
          else
            table.remove(tasks, i)
          end
        end
      end
    end
  }
end

local sched = scheduler()
sched:add(function()
  for i = 1, 3 do
    print("task1:", i)
    coroutine.yield()
  end
end)
sched:add(function()
  for i = 1, 2 do
    print("task2:", i)
    coroutine.yield()
  end
end)
sched:run()

print("\nSESSION35-OK")
