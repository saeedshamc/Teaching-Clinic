-- جلسه ۲۸ — Coroutine API

print("=== coroutine.wrap ===")
local gen = coroutine.wrap(function()
  for i = 1, 5 do
    coroutine.yield(i * i)
  end
end)
for i = 1, 5 do
  print(gen())
end

print("\n=== coroutine.running ===")
local co = coroutine.create(function()
  local running = coroutine.running()
  print("running is co:", running == co)
end)
coroutine.resume(co)
print("main running:", coroutine.running())

print("\n=== isyieldable ===")
local function test()
  print("inside yieldable:", coroutine.isyieldable())
  coroutine.yield()
end
local co2 = coroutine.create(test)
coroutine.resume(co2)
print("outside yieldable:", coroutine.isyieldable())

print("\n=== Error handling ===")
local co3 = coroutine.create(function()
  local x = nil
  print(x.field)  -- error
end)
local ok, err = coroutine.resume(co3)
print("ok:", ok, "err:", err)

print("\n=== Coroutine as iterator ===")
local function iter(t)
  local i = 0
  return coroutine.wrap(function()
    while true do
      i = i + 1
      if t[i] then
        coroutine.yield(i, t[i])
      else
        break
      end
    end
  end)
end
local t = {"a", "b", "c", "d"}
for i, v in iter(t) do
  print(i, v)
end

print("\n=== Nested coroutine ===")
local inner = coroutine.wrap(function()
  coroutine.yield("inner1")
  coroutine.yield("inner2")
end)
local outer = coroutine.wrap(function()
  print("outer start")
  print(inner())
  print(inner())
  print("outer end")
end)
outer()
