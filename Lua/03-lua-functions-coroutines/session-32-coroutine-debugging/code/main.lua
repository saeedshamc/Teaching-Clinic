-- جلسه ۳۲ — Debug کردن Coroutineها

print("=== Debug traceback ===")
local co = coroutine.create(function()
  local function level1()
    local function level2()
      error("deep error")
    end
    level2()
  end
  level1()
end)

local ok, err = coroutine.resume(co)
print("ok:", ok)
print("err:", err)

print("\n=== Status monitoring ===")
local co2 = coroutine.create(function()
  print("inside status:", coroutine.status(co2))
  coroutine.yield("paused")
  print("after resume")
end)
print("before:", coroutine.status(co2))
coroutine.resume(co2)
print("after yield:", coroutine.status(co2))
coroutine.resume(co2)
print("after done:", coroutine.status(co2))

print("\n=== Logging ===")
local function log(msg)
  local co = coroutine.running()
  print(string.format("[%s] %s", tostring(co), msg))
end

local co3 = coroutine.create(function()
  log("start")
  coroutine.yield()
  log("middle")
  coroutine.yield()
  log("end")
end)

coroutine.resume(co3)
coroutine.resume(co3)
coroutine.resume(co3)

print("\n=== debug.sethook ===")
local count = 0
debug.sethook(function(event, line)
  count = count + 1
  if count <= 10 then
    print(string.format("line %d: %s", line, event))
  end
end, "l")

local co4 = coroutine.create(function()
  for i = 1, 3 do
    coroutine.yield(i)
  end
end)

for i = 1, 3 do
  coroutine.resume(co4)
end

debug.sethook()
print("total line events:", count)

print("\n=== Common pitfalls ===")
-- resume dead coroutine
local co5 = coroutine.create(function() end)
coroutine.resume(co5)
print("resume dead:", coroutine.resume(co5))  -- false

-- yield outside coroutine
local ok2, err2 = pcall(function()
  coroutine.yield()
end)
print("yield outside:", ok2, err2)
