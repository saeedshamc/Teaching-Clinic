-- پروژهٔ جلسه ۲۷ — Coroutine Playground
local function basic()
  local co = coroutine.create(function()
    print("start")
    coroutine.yield("paused")
    print("resumed")
    return "done"
  end)
  print("status:", coroutine.status(co))
  coroutine.resume(co)
  print("status:", coroutine.status(co))
  coroutine.resume(co)
  print("status:", coroutine.status(co))
end

local function generator(n)
  local co = coroutine.create(function()
    for i = 1, n do
      coroutine.yield(i * i)
    end
  end)
  for i = 1, n do
    local _, v = coroutine.resume(co)
    print("square:", v)
  end
end

basic()
generator(5)
