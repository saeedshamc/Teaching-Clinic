-- جلسه ۳۱ — Coroutine به‌عنوان Iterator

print("=== Basic coroutine iterator ===")
local function iter(t)
  return coroutine.wrap(function()
    for i, v in ipairs(t) do
      coroutine.yield(i, v)
    end
  end)
end

for i, v in iter({"a", "b", "c"}) do
  print(i, v)
end

print("\n=== Infinite iterator ===")
local function naturals()
  return coroutine.wrap(function()
    local i = 0
    while true do
      i = i + 1
      coroutine.yield(i)
    end
  end)
end

for i in naturals() do
  if i > 10 then break end
  io.write(i .. " ")
end
print()

print("\n=== Countdown ===")
local function countdown(n)
  return coroutine.wrap(function()
    for i = n, 1, -1 do
      coroutine.yield(i)
    end
  end)
end
for i in countdown(5) do
  io.write(i .. " ")
end
print()

print("\n=== Iterator composition ===")
local function map(iter, f)
  return coroutine.wrap(function()
    for v in iter do
      coroutine.yield(f(v))
    end
  end)
end

local function filter(iter, f)
  return coroutine.wrap(function()
    for v in iter do
      if f(v) then coroutine.yield(v) end
    end
  end)
end

local nums = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
local iter = coroutine.wrap(function()
  for _, v in ipairs(nums) do coroutine.yield(v) end
end)
local evens = filter(iter, function(x) return x % 2 == 0 end)
local doubled = map(evens, function(x) return x * 2 end)
for v in doubled do
  io.write(v .. " ")
end
print()

print("\n=== Fibonacci iterator ===")
local function fib()
  return coroutine.wrap(function()
    local a, b = 0, 1
    while true do
      coroutine.yield(a)
      a, b = b, a + b
    end
  end)
end
for i in fib() do
  if i > 100 then break end
  io.write(i .. " ")
end
print()
