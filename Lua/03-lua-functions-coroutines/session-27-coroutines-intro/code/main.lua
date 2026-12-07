-- جلسه ۲۷ — Coroutineها: مقدمه

print("=== Basic coroutine ===")
local co = coroutine.create(function()
  print("start")
  coroutine.yield()
  print("middle")
  coroutine.yield()
  print("end")
end)

print("status:", coroutine.status(co))  -- suspended
coroutine.resume(co)
print("status:", coroutine.status(co))  -- suspended
coroutine.resume(co)
coroutine.resume(co)
print("status:", coroutine.status(co))  -- dead

print("\n=== With values ===")
local co2 = coroutine.create(function(a, b)
  print("args:", a, b)
  local x = coroutine.yield(a + b)
  print("got:", x)
  return "done"
end)

print(coroutine.resume(co2, 3, 4))  -- true 7
print(coroutine.resume(co2, "hi"))  -- true done

print("\n=== Generator ===")
local function gen(n)
  return coroutine.create(function()
    for i = 1, n do
      coroutine.yield(i)
    end
  end)
end

local g = gen(5)
for i = 1, 5 do
  local _, v = coroutine.resume(g)
  print("gen:", v)
end

print("\n=== Multiple yields ===")
local co3 = coroutine.create(function()
  coroutine.yield("first")
  coroutine.yield("second")
  coroutine.yield("third")
  return "done"
end)

for i = 1, 4 do
  local ok, v = coroutine.resume(co3)
  print(i, ok, v)
end
