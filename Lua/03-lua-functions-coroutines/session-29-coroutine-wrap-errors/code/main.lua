-- جلسه ۲۹ — coroutine.wrap و Error Propagation

print("=== wrap vs resume ===")
local co = coroutine.create(function()
  coroutine.yield(1)
  return 2
end)
print("resume:", coroutine.resume(co))
print("resume:", coroutine.resume(co))

local gen = coroutine.wrap(function()
  coroutine.yield(1)
  return 2
end)
print("wrap:", gen())
print("wrap:", gen())

print("\n=== Error in wrap ===")
local gen2 = coroutine.wrap(function()
  coroutine.yield(1)
  error("oops")
end)
print("first:", gen2())
local ok, err = pcall(gen2)
print("pcall:", ok, err)

print("\n=== Error in resume ===")
local co2 = coroutine.create(function()
  coroutine.yield(1)
  error("deep error")
end)
print("resume1:", coroutine.resume(co2))
print("resume2:", coroutine.resume(co2))

print("\n=== Debug traceback ===")
local co3 = coroutine.create(function()
  local function inner()
    error("deep error")
  end
  inner()
end)
local ok3, err3 = coroutine.resume(co3)
print("err:", err3)

print("\n=== coroutine.close ===")
local co4 = coroutine.create(function()
  for i = 1, 100 do
    coroutine.yield(i)
  end
end)
coroutine.resume(co4)
print("before close:", coroutine.status(co4))
coroutine.close(co4)
print("after close:", coroutine.status(co4))
