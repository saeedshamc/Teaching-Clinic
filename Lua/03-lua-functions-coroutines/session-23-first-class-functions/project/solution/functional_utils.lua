-- پروژهٔ جلسه ۲۳ — Functional Utils
local function map(t, f)
  local r = {}
  for i, v in ipairs(t) do r[i] = f(v) end
  return r
end

local function filter(t, f)
  local r = {}
  for _, v in ipairs(t) do
    if f(v) then table.insert(r, v) end
  end
  return r
end

local function reduce(t, f, init)
  local acc = init
  for _, v in ipairs(t) do acc = f(acc, v) end
  return acc
end

local function compose(f, g)
  return function(x) return f(g(x)) end
end

local function curry(f)
  return function(a)
    return function(b) return f(a, b) end
  end
end

-- تست
local nums = {1, 2, 3, 4, 5}
print("map:", table.concat(map(nums, function(x) return x * 2 end), ", "))
print("filter:", table.concat(filter(nums, function(x) return x % 2 == 0 end), ", "))
print("reduce:", reduce(nums, function(a, b) return a + b end, 0))

local add = curry(function(a, b) return a + b end)
print("curried:", add(5)(3))
