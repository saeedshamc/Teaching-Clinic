-- پروژهٔ جلسه ۳۱ — Iterator Library
local function iter(t)
  return coroutine.wrap(function()
    for i, v in ipairs(t) do coroutine.yield(i, v) end
  end)
end

local function map(iter, f)
  return coroutine.wrap(function()
    for v in iter do coroutine.yield(f(v)) end
  end)
end

local function filter(iter, f)
  return coroutine.wrap(function()
    for v in iter do
      if f(v) then coroutine.yield(v) end
    end
  end)
end

local function naturals()
  return coroutine.wrap(function()
    local i = 0
    while true do i = i + 1 coroutine.yield(i) end
  end)
end

local function take(iter, n)
  return coroutine.wrap(function()
    for i = 1, n do
      local v = iter()
      if v == nil then break end
      coroutine.yield(v)
    end
  end)
end

-- تست
local nums = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
local it = coroutine.wrap(function()
  for _, v in ipairs(nums) do coroutine.yield(v) end
end)
local evens = filter(it, function(x) return x % 2 == 0 end)
local squares = map(evens, function(x) return x * x end)
for v in squares do io.write(v .. " ") end
print()

for i in take(naturals(), 10) do io.write(i .. " ") end
print()
